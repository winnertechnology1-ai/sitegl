document.addEventListener('DOMContentLoaded', function() {
    AOS.init({ once: true, offset: 50, duration: 800, easing: 'ease-out-cubic' });

    // Fix for anchor links inside iframes/preview environments
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Handle Lead Form Submission
    const form = document.getElementById('lead-form');
    const successMsg = document.getElementById('success-message');
    const formSubtitle = document.getElementById('form-subtitle');

    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault(); 
            
            const button = form.querySelector('button[type="submit"]');
            const originalText = button.innerHTML;
            
            // Loading State
            button.innerHTML = '<span class="material-symbols-outlined animate-spin mr-2 align-middle text-sm">progress_activity</span>Processando...';
            button.disabled = true;
            
            // Gather form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            
            try {
                // Send Webhook to n8n
                const response = await fetch('https://n8n.hemeradeluxe.store/webhook/3ac1d468-cbbe-4300-97c8-bf65f6885f4d', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                
                // Hide form and show success regardless of specific error for better UX
                // Assuming 2xx success
                form.style.display = 'none';
                if (formSubtitle) formSubtitle.style.display = 'none';
                
                successMsg.classList.remove('hidden');
                successMsg.classList.add('animate-fade-in');
            } catch (error) {
                console.error('Error sending lead data:', error);
                button.innerHTML = 'Ocorreu um erro de rede. Tente novamente.';
                button.disabled = false;
            }
        });
    }
});
