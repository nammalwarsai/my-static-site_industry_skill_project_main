// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute('href'));
        section.scrollIntoView({ behavior: 'smooth' });
    });
});

// FAQ Toggle functionality
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        const isOpen = answer.style.maxHeight;
        
        // Close all other answers
        document.querySelectorAll('.faq-answer').forEach(a => {
            a.style.maxHeight = null;
        });
        
        // Toggle current answer
        if (!isOpen) {
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});

// Form validation
document.querySelector('.form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const fullname = document.querySelector('input[name="fullname"]').value;
    const email = document.querySelector('input[name="email"]').value;
    const phone = document.querySelector('input[name="phonenumber"]').value;
    const subject = document.querySelector('.subject').value;
    
    if (!fullname || !email || !phone || !subject) {
        alert('Please fill in all fields');
        return;
    }
    
    alert('Thank you for your message! We will get back to you soon.');
    this.reset();
});
