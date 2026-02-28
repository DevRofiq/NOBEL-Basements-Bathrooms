// Smooth Scrolling for Menu
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if(this.hash !== "") {
            e.preventDefault();
            const hash = this.hash;
            document.querySelector(hash).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Lead Form Submission
document.getElementById('leadForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you! Your request has been sent to Nobel Basements & Bathrooms. We will contact you shortly.');
    this.reset();
});