document.addEventListener('DOMContentLoaded', () => {
    // Select necessary DOM elements
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const messageBox = document.getElementById('message-box');
    const funMessage = document.getElementById('fun-message');
    const starContainer = document.createElement('div');

    // Define messages as constants
    const DAY_MESSAGE = "☀️ Good morning! The birds are chirping and adventure awaits!";
    const NIGHT_MESSAGE = "🦉 Owl mode! The night creatures have come out!";

    // Function to update and save the theme
    const updateTheme = (isDarkMode) => {
        if (isDarkMode) {
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
            showFunMessage(NIGHT_MESSAGE);
        } else {
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
            showFunMessage(DAY_MESSAGE);
        }
    };

    // Function to show the fun message
    const showFunMessage = (message) => {
        funMessage.textContent = message;
        messageBox.classList.remove('message-hidden');
        messageBox.classList.add('message-show');
    };

    // Function to create a dynamic starfield
    const createStars = (numberOfStars) => {
        starContainer.id = 'star-container';
        starContainer.innerHTML = ''; // Clear existing stars
        for (let i = 0; i < numberOfStars; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            star.style.top = `${Math.random() * 100}%`;
            star.style.left = `${Math.random() * 100}%`;
            star.style.width = `${Math.random() * 2 + 1}px`;
            star.style.height = star.style.width;
            star.style.animationDelay = `${Math.random() * 5}s`;
            star.style.animationDuration = `${Math.random() * 3 + 2}s`;
            starContainer.appendChild(star);
        }
        body.appendChild(starContainer);
    };

    // Check for saved theme on page load and apply it
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isInitialDark = savedTheme === 'dark' || (savedTheme === null && prefersDark);

    if (isInitialDark) {
        themeToggle.checked = true;
        // Add class directly to avoid transition animations on page load
        body.classList.add('dark-mode');
        createStars(100); // Create stars on initial load if dark mode
    }

    // Add a single, combined event listener to the theme toggle switch
    themeToggle.addEventListener('change', () => {
        updateTheme(themeToggle.checked);
        if (themeToggle.checked) {
            createStars(100);
        } else {
            starContainer.innerHTML = ''; // Remove stars in light mode
        }
    });

    // Hide the message box on click
    messageBox.addEventListener('click', () => {
        messageBox.classList.remove('message-show');
        messageBox.classList.add('message-hidden');
    });
});
