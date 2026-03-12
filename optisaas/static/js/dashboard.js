let spendChart = null;
let deptChart = null;
let appsChart = null;

// Get currency symbol
function getCurrencySymbol(currencyCode) {
    const symbols = {
        'USD': '$',
        'EUR': '€',
        'GBP': '£',
        'JPY': '¥',
        'CNY': '¥',
        'INR': '₹',
        'AUD': 'A$',
        'CAD': 'C$',
        'CHF': 'Fr',
        'SGD': 'S$',
        'HKD': 'HK$',
        'MXN': '$',
        'NZD': 'NZ$',
        'ZAR': 'R',
        'SEK': 'kr',
        'NOK': 'kr',
        'DKK': 'kr',
        'THB': '฿',
        'MYR': 'RM',
        'PHP': '₱',
        'PKR': '₨',
        'IDR': 'Rp',
        'VND': '₫',
        'BRL': 'R$',
    };
    return symbols[currencyCode] || '$';
}

function updateDashboard(period = 'year') {
    // Add timestamp to prevent caching
    const timestamp = new Date().getTime();
    fetch(`/api/dashboard?period=${period}&t=${timestamp}`, {
        headers: {
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0'
        }
    })
        .then(response => response.json())
        .then(data => {
            const currencySymbol = getCurrencySymbol(data.currency);
            
            // Update KPIs with correct currency symbol
            document.getElementById('kpi-spend').textContent = currencySymbol + data.total_spend.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('kpi-active').textContent = data.active_licenses.toLocaleString();
            document.getElementById('kpi-inactive').textContent = data.inactive_licenses.toLocaleString();
            document.getElementById('kpi-savings').textContent = currencySymbol + data.potential_savings.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('kpi-tools').textContent = data.tools.toLocaleString();
            
            // Update Period Buttons
            document.querySelectorAll('.period-btn').forEach(btn => {
                btn.classList.remove('bg-blue-50', 'border-blue-200', 'text-blue-700', 'active');
                btn.classList.add('bg-white', 'border-gray-300', 'text-gray-700');
            });
            document.querySelector(`[data-period="${period}"]`).classList.add('bg-blue-50', 'border-blue-200', 'text-blue-700', 'active');
            document.querySelector(`[data-period="${period}"]`).classList.remove('bg-white', 'border-gray-300', 'text-gray-700');
            
            // Format data for charts
            // Line Chart: Monthly Spend
            const spendCtx = document.getElementById('spendTrendChart').getContext('2d');
            const monthlyLabels = data.monthly_spend.map(item => item.month);
            const monthlyData = data.monthly_spend.map(item => item.spend);
            
            if (spendChart) {
                spendChart.destroy();
            }
            
            spendChart = new Chart(spendCtx, {
                type: 'line',
                data: {
                    labels: monthlyLabels,
                    datasets: [{
                        label: `Monthly Spend (${data.currency})`,
                        data: monthlyData,
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#ffffff',
                        pointBorderColor: '#3b82f6',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                        pointHoverRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: { borderDash: [2, 4], color: '#f3f4f6' },
                            ticks: { callback: function(value) { return currencySymbol + value; } }
                        },
                        x: {
                            grid: { display: false }
                        }
                    }
                }
            });
            
            // Bar Chart: Dept Usage
            const deptCtx = document.getElementById('deptUsageChart').getContext('2d');
            const deptLabels = data.department_usage.map(item => item.department);
            const deptData = data.department_usage.map(item => item.licenses);
            
            if (deptChart) {
                deptChart.destroy();
            }
            
            deptChart = new Chart(deptCtx, {
                type: 'bar',
                data: {
                    labels: deptLabels,
                    datasets: [{
                        label: 'Total Licenses',
                        data: deptData,
                        backgroundColor: '#60a5fa',
                        borderRadius: 4,
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: { borderDash: [2, 4], color: '#f3f4f6' }
                        },
                        x: {
                            grid: { display: false }
                        }
                    }
                }
            });
            
            // Pie Chart: Top Apps
            const appsCtx = document.getElementById('topAppsChart').getContext('2d');
            
            // Sort to top 5 and others
            let sortedApps = [...data.apps].sort((a, b) => b.cost - a.cost);
            let topApps = sortedApps.slice(0, 5);
            let otherCost = sortedApps.slice(5).reduce((sum, item) => sum + item.cost, 0);
            
            if (otherCost > 0) {
                topApps.push({app: 'Others', cost: otherCost});
            }
            
            const appLabels = topApps.map(item => item.app);
            const appData = topApps.map(item => item.cost);
            
            if (appsChart) {
                appsChart.destroy();
            }
            
            appsChart = new Chart(appsCtx, {
                type: 'doughnut',
                data: {
                    labels: appLabels,
                    datasets: [{
                        data: appData,
                        backgroundColor: [
                            '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#6b7280'
                        ],
                        borderWidth: 2,
                        borderColor: '#ffffff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '70%',
                    plugins: {
                        legend: {
                            position: 'right',
                            labels: {
                                padding: 20,
                                usePointStyle: true,
                                boxWidth: 8
                            }
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    let label = context.label || '';
                                    if (label) {
                                        label += ': ';
                                    }
                                    if (context.parsed !== null) {
                                        label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(context.parsed);
                                    }
                                    return label;
                                }
                            }
                        }
                    }
                }
            });
            
        })
        .catch(error => console.error('Error fetching dashboard data:', error));
}

document.addEventListener('DOMContentLoaded', () => {
    // Only run if on dashboard page
    if (!document.getElementById('spendTrendChart')) return;
    
    // Load initial dashboard data
    updateDashboard('year');
    
    // Add event listeners to period buttons
    document.querySelectorAll('.period-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const period = btn.getAttribute('data-period');
            updateDashboard(period);
        });
    });
});
