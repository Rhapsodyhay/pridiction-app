JavaScript Logic (main.js)
This handles the dynamic interactions, such as updating the "Live" status and handling slip additions.
document.addEventListener('DOMContentLoaded', () => {
    
    const slipButton = document.querySelector('button');
    if (slipButton) {
        slipButton.addEventListener('click', () => {
            // Simulate direct integration with SportyBet
            slipButton.textContent = "LINKING TO SPORTYBET...";
            slipButton.classList.add('opacity-50', 'pointer-events-none');
            
            setTimeout(() => {
                slipButton.innerHTML = `
                    <span class="material-symbols-outlined">check_circle</span>
                    SLIP SENT!
                `;
                slipButton.classList.remove('opacity-50');
                slipButton.classList.add('bg-white', 'text-black');
            }, 1500);
        });
    }

    // 2. Real-time Confidence Tick
    // Simulates live algorithm updates
    const confidenceBar = document.querySelector('[style*="width: 92%"]');
    if (confidenceBar) {
        setInterval(() => {
            const randomVariation = Math.floor(Math.random() * 3) - 1; // -1, 0, or +1
            const currentVal = 92;
            const newVal = Math.min(Math.max(currentVal + randomVariation, 85), 98);
            
            // In a real app, this would update based on live match data
            // confidenceBar.style.width = `${newVal}%`;
        }, 5000);
    }

    // 3. Navigation State Handling
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
       
            navLinks.forEach(l => {
                l.classList.remove('text-[#54E245]', 'bg-[#54E245]/10');
                l.classList.add('text-slate-500');
            });
            
            link.classList.add('text-[#54E245]', 'bg-[#54E245]/10');
            link.classList.remove('text-slate-500');
        });
    });
});
