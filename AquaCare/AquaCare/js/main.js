// AquaCare Main JavaScript File

// Navbar scroll effect
window.addEventListener('scroll', function() {
  if (window.scrollY > 50) {
    document.querySelector('.navbar').classList.add('scrolled');
  } else {
    document.querySelector('.navbar').classList.remove('scrolled');
  }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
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

// Add loading animation
window.addEventListener('load', function() {
  document.body.classList.add('loaded');
});

// Mobile menu toggle enhancement
document.addEventListener('DOMContentLoaded', function() {
  const navbarToggler = document.querySelector('.navbar-toggler');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  
  if (navbarToggler && navbarCollapse) {
    navbarToggler.addEventListener('click', function() {
      navbarCollapse.classList.toggle('show');
    });
  }
});

// Form submission handling
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.querySelector('#contact form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      // Add your form submission logic here
      alert('Thank you for your message! We will get back to you soon.');
    });
  }
}); 

// Show more gallery images on button click
function showMoreGalleryImages() {
  document.querySelectorAll('.extra-gallery-img').forEach(function(el) {
    el.classList.remove('d-none');
  });
  var btn = document.getElementById('viewMoreBtn');
  if (btn) btn.style.display = 'none';
} 

// Send WhatsApp message with form data
function sendWhatsAppMessage(event) {
  event.preventDefault();
  var name = document.getElementById('userName').value.trim();
  var email = document.getElementById('userEmail').value.trim();
  var service = document.getElementById('serviceType').value;
  var message = document.getElementById('userMessage').value.trim();
  var phone = '94721465144'; // Your WhatsApp number

  var text = `Hello AquaCare!%0A%0AName: ${name}%0AEmail: ${email}%0AService: ${service}%0ARequirement: ${message}`;
  var url = `https://wa.me/${phone}?text=${text}`;
  alert('WhatsApp URL generated:\n' + url); // Debug alert
  window.open(url, '_blank');
  document.getElementById('contactForm').reset();
  return false;
} 