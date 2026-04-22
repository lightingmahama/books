const overlay = document.getElementById('formOverlay');
        const form = document.getElementById('autoForm');

        
        window.addEventListener('load', () => {
            setTimeout(() => { overlay.style.display = 'flex'; }, 2000); 
        });

        
        function toggleForm() {
            overlay.style.display = (overlay.style.display === 'flex') ? 'none' : 'flex';
        }

        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            overlay.style.display = 'none';
        });