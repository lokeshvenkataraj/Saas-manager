document.addEventListener('DOMContentLoaded', () => {
    // View Department Details button functionality
    document.querySelectorAll('.view-details-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const department = btn.getAttribute('data-department');
            
            // Redirect to inventory page with department filter
            window.location.href = `/inventory?department=${encodeURIComponent(department)}`;
        });
    });
});
