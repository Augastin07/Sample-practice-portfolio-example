// Form submission handling with Email integration
document.getElementById('portfolioForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value || 'New Portfolio Inquiry',
        message: document.getElementById('message').value
    };
    
    // Show loading state
    const submitBtn = document.getElementById('submitBtn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Hide any previous messages
    const feedbackDiv = document.getElementById('formFeedback');
    feedbackDiv.className = 'form-message';
    feedbackDiv.style.display = 'none';
    
    try {
        // Using FormSubmit.co service to send email
        const response = await fetch('https://formsubmit.co/ajax/augastin8870@gmail.com', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                name: formData.name,
                email: formData.email,
                subject: formData.subject,
                message: formData.message,
                _template: 'table',
                _captcha: 'false'
            })
        });
        
        const result = await response.json();
        
        if (response.ok && result.success) {
            // Success message
            feedbackDiv.className = 'form-message success';
            feedbackDiv.innerHTML = '<i class="fas fa-check-circle"></i> Message sent successfully! I\'ll get back to you soon.';
            feedbackDiv.style.display = 'block';
            
            // Reset form
            document.getElementById('portfolioForm').reset();
        } else {
            throw new Error('Failed to send message');
        }
    } catch (error) {
        // Error message
        feedbackDiv.className = 'form-message error';
        feedbackDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i> Failed to send message. Please try again or email directly.';
        feedbackDiv.style.display = 'block';
        console.error('Form submission error:', error);
    } finally {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Auto-hide success message after 5 seconds
        if (feedbackDiv.classList.contains('success')) {
            setTimeout(() => {
                feedbackDiv.style.display = 'none';
            }, 5000);
        }
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add active state to navigation based on scroll position
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = '#2563eb';
        } else {
            link.style.color = '#334155';
        }
    });
});

// Add animation to skill tags on scroll
const skillTags = document.querySelectorAll('.skill-tag');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

skillTags.forEach(tag => {
    tag.style.opacity = '0';
    tag.style.transform = 'translateY(20px)';
    tag.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.1s';
    observer.observe(tag);
});

// Form input validation and enhancement
const formInputs = document.querySelectorAll('#portfolioForm input, #portfolioForm textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
        this.parentElement.style.transition = 'transform 0.2s ease';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// Add year to footer copyright
const footerYear = document.querySelector('footer p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.innerHTML = footerYear.innerHTML.replace('2025', currentYear);
}

// Console greeting (optional)
console.log('👋 Welcome to Augastin Praveenraj\'s portfolio! Feel free to reach out via the contact form.');