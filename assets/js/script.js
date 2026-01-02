// ===== Scroll Animation Observer =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all scroll-animate elements on page load
document.addEventListener('DOMContentLoaded', function() {
    const scrollElements = document.querySelectorAll('.scroll-animate');
    scrollElements.forEach(element => {
        observer.observe(element);
    });
});

// ===== Navbar Scroll Effect =====
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
});

// ===== Counter Animation for Statistics =====
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString() + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString() + '+';
        }
    }, 16);
}

// Start counter animation when stats section is visible
let statsAnimated = false;
const statsSection = document.querySelector('.statistics-section');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !statsAnimated) {
            statsAnimated = true;
            const statNumbers = document.querySelectorAll('.stat-number');
            
            statNumbers.forEach(element => {
                const text = element.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                animateCounter(element, number);
            });
        }
    }, { threshold: 0.5 });
    
    statsObserver.observe(statsSection);
}

// ===== Form Validation =====
function validateContactForm() {
    const form = document.getElementById('contactForm');
    const fullName = document.getElementById('fullName');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    
    let isValid = true;
    
    // Reset error messages
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    
    // Validate Full Name
    if (!fullName || !fullName.value.trim()) {
        if (fullName) showError(fullName, 'Full Name is required');
        isValid = false;
    } else if (fullName.value.trim().length < 3) {
        showError(fullName, 'Name must be at least 3 characters');
        isValid = false;
    }
    
    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !email.value.trim()) {
        if (email) showError(email, 'Email is required');
        isValid = false;
    } else if (!emailRegex.test(email.value)) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate Message
    if (!message || !message.value.trim()) {
        if (message) showError(message, 'Message is required');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showError(message, 'Message must be at least 10 characters');
        isValid = false;
    }
    
    return isValid;
}

function showError(field, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message text-danger small mt-1';
    errorDiv.textContent = message;
    field.parentElement.appendChild(errorDiv);
    field.classList.add('is-invalid');
}

// ===== Form Submission Handler =====
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateContactForm()) {
                // Show success message
                const successMsg = document.createElement('div');
                successMsg.className = 'success-message alert alert-success mt-3';
                successMsg.textContent = 'Thank you for your message! We will get back to you soon.';
                contactForm.appendChild(successMsg);
                
                // Clear form
                contactForm.reset();
                document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
                
                // Remove success message after 5 seconds
                setTimeout(() => {
                    successMsg.remove();
                }, 5000);
            }
        });
    }
    
    // Clear error message on input focus
    document.querySelectorAll('.form-control').forEach(input => {
        input.addEventListener('focus', function() {
            this.classList.remove('is-invalid');
            const errorMsg = this.parentElement.querySelector('.error-message');
            if (errorMsg) {
                errorMsg.remove();
            }
        });
    });
    
    // Smooth scroll for navigation links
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
});

// ===== Smooth Scroll on Page Load =====
if (window.location.hash) {
    setTimeout(() => {
        const target = document.querySelector(window.location.hash);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    }, 100);
}

<!--<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="description" content="Alumni Network Portal - Connect alumni, share jobs and build professional network">
    <meta name="keywords" content="Alumni, Network, Jobs, College, Networking, Career">
    <meta name="author" content="Chada Srija">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta property="og:title" content="Alumni Network Portal - Connect & Grow">
    <meta property="og:description" content="Connect with alumni, search for batchmates, and access exclusive job opportunities.">
    <meta property="og:type" content="website">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Alumni Network Portal">
    <meta name="twitter:description" content="Building lifelong connections beyond graduation">

    <title>Alumni Network Portal - Connect & Grow</title>

    <!-- Bootstrap CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    
    <!-- Font Awesome for icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Google Fonts: Poppins + Inter -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Poppins:wght@600;700&display=swap" rel="stylesheet">

    <!-- Tailwind CDN (small, for utility/demo use) -->
    <script src="https://cdn.tailwindcss.com"></script>

    <!-- Custom CSS -->
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
    <!-- Navbar Start -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div class="container">
            <a class="navbar-brand" href="index.html" aria-label="Alumni Portal Home">
                <i class="fas fa-graduation-cap"></i> Alumni Portal
            </a>

            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item">
                        <a class="nav-link active" href="index.html">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="about.html">About</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="services.html">Services</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="contact.html">Contact</a>
                    </li>
                </ul>
            </div>
            <!-- Desktop-only nav (always visible on large screens) -->
            <div class="d-none d-lg-flex ms-auto">
                <ul class="navbar-nav">
                    <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
                    <li class="nav-item"><a class="nav-link" href="about.html">About</a></li>
                    <li class="nav-item"><a class="nav-link" href="services.html">Services</a></li>
                    <li class="nav-item"><a class="nav-link" href="contact.html">Contact</a></li>
                </ul>
            </div>
        </div>
    </nav>
    <div class="navbar-spacing"></div>
    <!-- Navbar End -->

    <main>
        <!-- Hero Section -->
        <section class="hero-section" id="home" role="banner" aria-label="Welcome section">
            <div class="container">
                <h1>Welcome to Alumni Network Portal</h1>
                <p>Connecting Alumni | Sharing Opportunities | Building Careers</p>
                <a href="about.html" class="btn btn-primary mt-4" aria-label="Explore more about alumni network">
                    <i class="fas fa-arrow-right"></i> Explore More
                </a>
            </div>
        </section>

        <!-- Features Section -->
        <section class="features-section bg-light py-5" id="features" aria-label="Features section">
            <div class="container">
                <h2 class="text-center">Why Choose Us?</h2>
                <div class="row g-4">
                    <div class="col-md-4">
                        <div class="feature-box scroll-animate">
                            <div style="font-size: 3rem; margin-bottom: 20px;">🌐</div>
                            <h5>Global Network</h5>
                            <p>Connect with alumni from around the world and expand your professional circles across continents.</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="feature-box scroll-animate">
                            <div style="font-size: 3rem; margin-bottom: 20px;">💼</div>
                            <h5>Job Board</h5>
                            <p>Access exclusive job opportunities and career growth resources shared by successful alumni.</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="feature-box scroll-animate">
                            <div style="font-size: 3rem; margin-bottom: 20px;">🤝</div>
                            <h5>Networking Events</h5>
                            <p>Attend virtual and physical events to meet fellow graduates and mentors in your field.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- About Summary Section -->
        <section class="about-summary py-5" id="about" aria-label="About summary">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-md-6">
                        <h2 style="color: #0d6efd; font-weight:700;">About the Alumni Portal</h2>
                        <p>We connect graduates worldwide to share opportunities, mentorship, and career resources. Join a community that supports growth and collaboration.</p>
                        <a href="about.html" class="btn btn-secondary mt-3">Learn More</a>
                    </div>
                    <div class="col-md-6">
                        <img src="assets/images/alumni-group.jpg" alt="Alumni group networking" class="img-fluid rounded" onerror="this.src='https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop'">
                    </div>
                </div>
            </div>
        </section>

        <!-- Services Section (summary) -->
        <section class="services-summary-section py-5" id="services" aria-label="Services section">
            <div class="container">
                <h2 class="text-center mb-4">Our Services</h2>
                <p class="text-center mb-4">Quick access to core offerings — job board, mentorship, alumni directory.</p>
                <div class="row g-4">
                    <div class="col-md-4">
                        <div class="feature-box scroll-animate">
                            <div class="tw-badge inline-flex items-center bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-medium" style="display:inline-block"></div>
                            <h5 class="mt-3">Job Board</h5>
                            <p>Search and post job openings targeted to our alumni community.</p>
                            <a href="services.html" class="btn btn-secondary mt-3">Explore Jobs</a>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="feature-box scroll-animate">
                            <h5>Mentorship</h5>
                            <p>Connect with mentors from your industry for career guidance.</p>
                            <a href="services.html" class="btn btn-secondary mt-3">Learn More</a>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="feature-box scroll-animate">
                            <h5>Alumni Directory</h5>
                            <p>Find batchmates using search filters and connect instantly.</p>
                            <a href="services.html" class="btn btn-secondary mt-3">View Directory</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Statistics Section -->
        <section class="statistics-section py-5" id="stats" aria-label="Statistics section">
            <div class="container">
                <h2 class="text-center mb-5">By The Numbers</h2>
                <div class="row text-center">
                    <div class="col-md-3">
                        <div class="stat-box scroll-animate">
                            <h3 class="stat-number">10,000</h3>
                            <p>Active Alumni</p>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="stat-box scroll-animate">
                            <h3 class="stat-number">500</h3>
                            <p>Job Openings</p>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="stat-box scroll-animate">
                            <h3 class="stat-number">50</h3>
                            <p>Events Yearly</p>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="stat-box scroll-animate">
                            <h3 class="stat-number">25</h3>
                            <p>Countries</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Testimonials Section -->
        <section class="testimonials-section bg-light py-5" id="testimonials" aria-label="Testimonials section">
            <div class="container">
                <h2 class="text-center">Success Stories</h2>
                <div class="row g-4 mt-3">
                    <div class="col-md-4">
                        <div class="testimonial-card scroll-animate">
                            <p class="testimonial-text">"This portal helped me reconnect with my batch friends and I found my dream job within weeks! Highly recommended."</p>
                            <div style="display: flex; align-items: center; gap: 12px; margin-top: 15px;">
                                <div style="width: 45px; height: 45px; background: linear-gradient(135deg, #0d6efd, #0a58ca); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 1.2rem;">RK</div>
                                <div>
                                    <p class="testimonial-author mb-0">Rajesh Kumar</p>
                                    <small style="color: #999;">2018 Batch</small>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="testimonial-card scroll-animate">
                            <p class="testimonial-text">"Excellent platform for professional networking. The job board is incredibly valuable and the community is supportive."</p>
                            <div style="display: flex; align-items: center; gap: 12px; margin-top: 15px;">
                                <div style="width: 45px; height: 45px; background: linear-gradient(135deg, #0d6efd, #0a58ca); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 1.2rem;">PS</div>
                                <div>
                                    <p class="testimonial-author mb-0">Priya Singh</p>
                                    <small style="color: #999;">2019 Batch</small>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="testimonial-card scroll-animate">
                            <p class="testimonial-text">"Being able to mentor juniors from my college through this portal is rewarding and meaningful. Great initiative!"</p>
                            <div style="display: flex; align-items: center; gap: 12px; margin-top: 15px;">
                                <div style="width: 45px; height: 45px; background: linear-gradient(135deg, #0d6efd, #0a58ca); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 1.2rem;">AP</div>
                                <div>
                                    <p class="testimonial-author mb-0">Amit Patel</p>
                                    <small style="color: #999;">2015 Batch</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="cta-section py-5" style="background: linear-gradient(135deg, #0d6efd 0%, #0a58ca 50%, #0047ab 100%); color: white;">
            <div class="container text-center">
                <h2>Ready to Join Our Alumni Community?</h2>
                <p class="mt-3 mb-4" style="font-size: 1.1rem;">Register now and start building meaningful connections with fellow alumni worldwide.</p>
                <div>
                    <a href="about.html" class="btn btn-light me-3 mb-2">
                        <i class="fas fa-user-plus"></i> Get Started
                    </a>
                    <a href="contact.html" class="btn btn-outline-light mb-2">
                        <i class="fas fa-envelope"></i> Contact Us
                    </a>
                </div>
            </div>
        </section>
    </main>

    <!-- Contact Summary Section -->
    <section id="contact" class="py-5" aria-label="Contact summary">
        <div class="container text-center">
            <h3>Need help or want to join?</h3>
            <p class="mb-3">Reach out to us or register to become part of the alumni network.</p>
            <a href="contact.html" class="btn btn-primary">Contact / Register</a>
        </div>
    </section>


    <!-- Footer -->
    <footer class="bg-dark text-white">
        <div class="footer-content">
            <div>
                <h6 style="color: #0d6efd; margin-bottom: 10px;">Alumni Portal</h6>
                <p style="margin: 0; opacity: 0.8;">Building lifelong connections beyond graduation</p>
            </div>

            <div>
                <h6 style="color: #0d6efd; margin-bottom: 10px;">Follow Us</h6>
                <div class="social-icons">
                    <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                    <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                    <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                    <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                </div>
            </div>
        </div>
        <hr style="border-color: rgba(255,255,255,0.1); margin: 20px 0;">
        <p class="text-center mb-0">&copy; 2025 Alumni Network Portal | Designed by Chada Srija | All Rights Reserved</p>
    </footer>

    <!-- Scripts -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
    <script src="assets/js/script.js"></script>
</body>
</html> 