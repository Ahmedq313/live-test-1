document.addEventListener('DOMContentLoaded', () => {
    // Show welcome message
    console.log('مرحباً بكم في موقعي العصري! 🚀');

    // Add active class to current nav item
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            navLinks.forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');
        });
    });
});
