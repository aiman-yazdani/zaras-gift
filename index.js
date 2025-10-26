document.addEventListener('DOMContentLoaded', () => {
    const flowers = document.querySelectorAll('.flower');
    const bouquetContainer = document.querySelector('.bouquet-container');
    const message = document.querySelector('.message');
    const petalsContainer = document.querySelector('.falling-petals-container');
    let messageTimeout;
    
    // Function to reset the animation by removing all animation classes
    function resetAnimation() {
        bouquetContainer.classList.remove('animate');
        message.classList.remove('show');
        petalsContainer.innerHTML = '';
        flowers.forEach(flower => {
            flower.classList.remove('grow', 'bloom');
        });
        // Clear any pending message animation
        clearTimeout(messageTimeout);
    }

    // Function to create and start the falling petals animation
    function startFallingPetals() {
        const colors = ['var(--pink)', 'var(--purple)', 'var(--yellow)', 'var(--white)', 'var(--light-pink)', 'var(--red)'];
        const petalCount = 30;

        for (let i = 0; i < petalCount; i++) {
            const petal = document.createElement('div');
            petal.classList.add('falling-petal');
            
            petal.style.setProperty('--c', colors[Math.floor(Math.random() * colors.length)]);
            petal.style.left = Math.random() * 100 + 'vw';
            petal.style.animationDuration = (Math.random() * 5 + 8) + 's'; // 8s to 13s
            petal.style.animationDelay = Math.random() * 10 + 's'; // 0s to 10s
            petal.style.setProperty('--drift', (Math.random() * 100 - 50) + 'px'); // -50px to 50px drift

            petalsContainer.appendChild(petal);
        }
    }
    
    // Function to start the animation sequence
    function startAnimation() {
        // Trigger the ribbon animation
        // Use rAF to ensure any class removals from resetAnimation are processed before adding this one.
        requestAnimationFrame(() => {
            bouquetContainer.classList.add('animate');
        });
    
        flowers.forEach((flower, index) => {
            // Stagger the growth of each stem
            setTimeout(() => {
                flower.classList.add('grow');
            }, index * 200); // 200ms delay between each flower stem growth
    
            // Stagger the blooming of each flower
            setTimeout(() => {
                flower.classList.add('bloom');
            }, 800 + index * 400); // Start blooming after 0.8s, with a 400ms stagger
        });

        // Set a timeout to show the message after the bouquet is fully grown
        messageTimeout = setTimeout(() => {
            message.classList.add('show');
            startFallingPetals();
        }, 4000); // Actions start after 4 seconds, when animation is complete
    }
    
    // Add a click listener to the body to restart the animation
    document.body.addEventListener('click', () => {
        resetAnimation();
        // Use requestAnimationFrame to allow the browser to process the reset before starting the new animation.
        // This is more reliable than a short timeout.
        requestAnimationFrame(() => {
            startAnimation();
        });
    });
    
    // Start the animation for the first time on page load
    startAnimation();
});
