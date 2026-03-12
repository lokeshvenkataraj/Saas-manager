document.addEventListener('DOMContentLoaded', () => {
    // Dismiss button functionality
    document.querySelectorAll('.dismiss-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const card = btn.closest('.recommendation-card');
            
            // Fade out and remove the card
            card.style.opacity = '0';
            card.style.transform = 'scale(0.95)';
            card.style.transition = 'all 0.3s ease';
            
            setTimeout(() => {
                card.remove();
                
                // Check if all cards are gone
                const grid = document.getElementById('recommendations-grid');
                if (grid.querySelectorAll('.recommendation-card').length === 0) {
                    // Show "All Optimized" message
                    grid.innerHTML = `
                        <div class="col-span-1 md:col-span-2 lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                            <div class="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mb-4">
                                <i class="fas fa-check text-2xl"></i>
                            </div>
                            <h3 class="text-xl font-bold text-gray-900 mb-2">All Optimized!</h3>
                            <p class="text-gray-500">You currently have no unused licenses. Great job managing your SaaS spend.</p>
                        </div>
                    `;
                }
            }, 300);
        });
    });
    
    // Take Action button functionality
    document.querySelectorAll('.take-action-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const appName = btn.getAttribute('data-app-name');
            
            // Redirect to the edit subscription page
            window.location.href = `/subscriptions?edit=${encodeURIComponent(appName)}`;
        });
    });
});
