// This file is currently minimal but serves as a placeholder for
// future interactive features, such as form validation or more complex
// animations.

// A simple console log to confirm the script is loaded.
console.log("Yoga Vibe homepage loaded successfully!🧘‍♀️");

// Example of a simple smooth scrolling function for anchor links.
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Prevent the default jump action
        e.preventDefault();

        // Smoothly scroll to the target element
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
