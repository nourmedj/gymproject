document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. WhatsApp Consultation Logic ---
    const form = document.getElementById('whatsappForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get Values
        const name = document.getElementById('name').value;
        const goal = document.getElementById('goal').value;
        const level = document.getElementById('level').value;

        // Validation (Basic)
        if (!name || !goal || !level) {
            alert("Please fill in all fields to book your strategy call.");
            return;
        }

        // Construct Message
        // EncodeURIComponent ensures the text is URL-safe
        const message = `🔥 *Strategy Call Request* %0A%0A*Name:* ${name}%0A*Goal:* ${goal}%0A*Level:* ${level}%0A%0AI'm ready to start my transformation.`;

        // Replace with actual WhatsApp Number (Country Code + Number, no + or -)
        // Example: 15551234567
        const phoneNumber = "15551234567"; 

        // Redirect
        const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
        window.open(whatsappURL, '_blank');
        
        form.reset();
    });


    // --- 2. Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Run animation once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));


    // --- 3. Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // --- 4. Navbar Background on Scroll ---
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(17, 17, 17, 1)';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'rgba(17, 17, 17, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

});