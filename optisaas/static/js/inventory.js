document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    const departmentFilter = document.getElementById('department-filter');
    const tableBody = document.getElementById('inventory-table-body');
    const selectAllCheckbox = document.getElementById('select-all-checkbox');
    const bulkDeleteBtn = document.getElementById('bulk-delete-btn');
    const printBtn = document.getElementById('print-btn');
    const selectedCountSpan = document.getElementById('selected-count');
    
    // Store original rows for filtering
    const allRows = Array.from(tableBody.querySelectorAll('tr'));
    
    // Check if department is set in URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const selectedDepartmentFromUrl = urlParams.get('department');
    const searchFromUrl = urlParams.get('search');
    
    if (selectedDepartmentFromUrl) {
        departmentFilter.value = selectedDepartmentFromUrl;
    }
    
    if (searchFromUrl) {
        searchInput.value = searchFromUrl;
    }
    
    // Search and filter functionality
    function filterTable() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedDepartment = departmentFilter.value;
        
        allRows.forEach(row => {
            const appName = row.getAttribute('data-app').toLowerCase();
            const department = row.getAttribute('data-department');
            
            const matchesSearch = appName.includes(searchTerm);
            const matchesDepartment = !selectedDepartment || department === selectedDepartment;
            
            row.style.display = (matchesSearch && matchesDepartment) ? '' : 'none';
        });
    }
    
    // Event listeners for search and filter
    if (searchInput) {
        searchInput.addEventListener('input', filterTable);
    }
    
    if (departmentFilter) {
        departmentFilter.addEventListener('change', filterTable);
    }
    
    // Apply initial filter if department or search is in URL
    if (selectedDepartmentFromUrl || searchFromUrl) {
        filterTable();
    }
    
    // Edit button functionality
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const appName = btn.getAttribute('data-app-name');
            // Redirect to add subscription page with edit mode
            window.location.href = `/subscriptions?edit=${encodeURIComponent(appName)}`;
        });
    });
    
    // Checkbox functionality
    function updateBulkDeleteButton() {
        const checkedBoxes = document.querySelectorAll('.row-checkbox:checked');
        const count = checkedBoxes.length;
        selectedCountSpan.textContent = count;
        
        if (count > 0) {
            bulkDeleteBtn.classList.remove('hidden');
        } else {
            bulkDeleteBtn.classList.add('hidden');
        }
    }
    
    // Select all checkbox
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', () => {
            const isChecked = selectAllCheckbox.checked;
            document.querySelectorAll('.row-checkbox').forEach(checkbox => {
                const row = checkbox.closest('tr');
                if (row.style.display !== 'none') {
                    checkbox.checked = isChecked;
                }
            });
            updateBulkDeleteButton();
        });
    }
    
    // Individual row checkboxes
    document.querySelectorAll('.row-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            updateBulkDeleteButton();
            // Uncheck "Select All" if any item is unchecked
            if (!checkbox.checked && selectAllCheckbox) {
                selectAllCheckbox.checked = false;
            }
        });
    });
    
    // Bulk delete functionality
    if (bulkDeleteBtn) {
        bulkDeleteBtn.addEventListener('click', () => {
            const selectedCheckboxes = document.querySelectorAll('.row-checkbox:checked');
            const appNames = Array.from(selectedCheckboxes).map(cb => cb.getAttribute('data-app-name'));
            
            if (appNames.length === 0) {
                alert('Please select at least one subscription to delete.');
                return;
            }
            
            const confirmMessage = `Are you sure you want to delete ${appNames.length} subscription(s)?\n\n${appNames.join('\n')}`;
            if (confirm(confirmMessage)) {
                // Send bulk delete request to backend
                fetch('/api/subscriptions/bulk-delete', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ app_names: appNames })
                })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        alert(`${data.deleted_count} subscription(s) deleted successfully.`);
                        location.reload();
                    } else {
                        alert('Error deleting subscriptions: ' + data.message);
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('Error deleting subscriptions');
                });
            }
        });
    }
    
    // Print button functionality
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }
});
