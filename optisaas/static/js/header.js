document.addEventListener('DOMContentLoaded', () => {
    // Global Search functionality
    const globalSearch = document.getElementById('global-search');
    if (globalSearch) {
        globalSearch.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const searchTerm = globalSearch.value.toLowerCase();
                
                // Check current page and search accordingly
                const currentPage = window.location.pathname;
                
                if (currentPage.includes('/inventory')) {
                    // Search in inventory page
                    const searchInput = document.getElementById('search-input');
                    if (searchInput) {
                        searchInput.value = searchTerm;
                        searchInput.dispatchEvent(new Event('input'));
                    }
                } else if (currentPage.includes('/recommendations')) {
                    // Filter recommendations
                    const cards = document.querySelectorAll('.recommendation-card');
                    cards.forEach(card => {
                        const appName = card.getAttribute('data-app-name').toLowerCase();
                        card.style.display = appName.includes(searchTerm) ? '' : 'none';
                    });
                } else {
                    // Redirect to inventory with search
                    window.location.href = `/inventory?search=${encodeURIComponent(searchTerm)}`;
                }
            }
        });
    }
    
    // Notification Bell functionality
    const notificationBtn = document.getElementById('notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Show a notification alert
            const notifications = [
                '✅ Dashboard updated with latest data',
                '⚠️ You have unused licenses that can be optimized',
                '📊 Monthly spending report is ready',
                '🔔 No new critical alerts'
            ];
            
            const randomNotif = notifications[Math.floor(Math.random() * notifications.length)];
            alert('📬 Notifications\n\n' + randomNotif);
        });
    }
    
    // Admin Dropdown functionality
    const adminDropdownBtn = document.getElementById('admin-dropdown-btn');
    const adminDropdownMenu = document.getElementById('admin-dropdown-menu');
    
    if (adminDropdownBtn && adminDropdownMenu) {
        adminDropdownBtn.addEventListener('click', (e) => {
            e.preventDefault();
            adminDropdownMenu.classList.toggle('hidden');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!adminDropdownBtn.contains(e.target) && !adminDropdownMenu.contains(e.target)) {
                adminDropdownMenu.classList.add('hidden');
            }
        });
    }
    
    // Handle search from inventory URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const searchParam = urlParams.get('search');
    if (searchParam && document.getElementById('search-input')) {
        document.getElementById('search-input').value = searchParam;
        document.getElementById('search-input').dispatchEvent(new Event('input'));
    }
});
