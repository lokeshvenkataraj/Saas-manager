document.addEventListener('DOMContentLoaded', () => {
    const exportBtn = document.getElementById('export-csv-btn');
    
    if (exportBtn) {
        exportBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Get table data
            const table = document.querySelector('table tbody');
            const rows = table.querySelectorAll('tr');
            
            let csv = 'App Name,Department,Billing Cycle,License Price,Monthly Cost\n';
            
            rows.forEach(row => {
                const cells = row.querySelectorAll('td');
                const appName = cells[0]?.textContent?.trim() || '';
                const department = cells[1]?.textContent?.trim() || '';
                const billingCycle = cells[2]?.textContent?.trim() || '';
                const licensePrice = cells[3]?.textContent?.trim() || '';
                const monthlyCost = cells[4]?.textContent?.trim() || '';
                
                // Escape commas and quotes in CSV
                csv += `"${appName}","${department}","${billingCycle}","${licensePrice}","${monthlyCost}"\n`;
            });
            
            // Create blob and download
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            
            link.setAttribute('href', url);
            link.setAttribute('download', `invoices-${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }
});
