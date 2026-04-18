// basic interactivity for logistics and technology page

// smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function () {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // simple form validation
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function (e) {
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const age = document.getElementById('age');
            let messages = [];

            if (!name.value.trim()) {
                messages.push('Name is required.');
            }
            if (!email.value.trim()) {
                messages.push('Email is required.');
            } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) {
                messages.push('Please enter a valid email address.');
            }
            if (age.value) {
                const a = parseInt(age.value, 10);
                if (a < 18 || a > 50) {
                    messages.push('Age must be between 18 and 50.');
                }
            }

            if (messages.length > 0) {
                e.preventDefault();
                alert(messages.join('\n'));
            }
        });
    }
});
