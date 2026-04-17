document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-element');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select all elements to animate
    const hiddenElements = document.querySelectorAll('.hidden-element, .hidden-left, .hidden-right');
    
    hiddenElements.forEach(el => {
        observer.observe(el);
    });

    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        mobileMenuToggle.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
            mobileMenuToggle.classList.remove('active');
        });
    });


    const weightInput = document.getElementById('weight');
    const heightInput = document.getElementById('height');
    const bmiInput = document.getElementById('bmi');
    const formMessage = document.getElementById('formMessage');


        const weight = parseFloat(weightInput.value);
        const heightCm = parseFloat(heightInput.value);
        if (weight > 0 && heightCm > 0) {
            const heightM = heightCm / 100;
            const bmi = (weight / (heightM * heightM)).toFixed(2);
            let category = "";
            if (bmi < 18.5) category = "Underweight";
            else if (bmi < 24.9) category = "Normal";
            else if (bmi < 29.9) category = "Overweight";
            else category = "Obese";
            
            bmiInput.value = `${bmi} - ${category}`;
        } else {
            bmiInput.value = "";
        }
    }

    if (weightInput && heightInput) {
        weightInput.addEventListener('input', calculateBMI);
        heightInput.addEventListener('input', calculateBMI);
    }

    // Live Apps Script URL - Form submission
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
            submitBtn.disabled = true;
            
            const payload = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                age: document.getElementById('age').value,
                weight: document.getElementById('weight').value,
                height: document.getElementById('height').value,
                bmi: document.getElementById('bmi').value,
                problem: document.getElementById('problem').value
            };

            const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyUeV3Rao-8cGLEUIHHKQqcpC8DHesl62tVVDuVEx43Hz7IEJKdvy5tOsq2BqtDrv1d/exec';

            try {
                await fetch(GOOGLE_SCRIPT_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                
                formMessage.style.display = 'block';
                formMessage.style.color = '#25d366';
                formMessage.innerText = "✅ Success! Data saved to Sheets. Check email for reply from Mohnish Sir (8055492441).";
                form.reset();
                bmiInput.value = "";
            } catch (err) {
                formMessage.style.display = 'block';
                formMessage.style.color = '#e63946';
                formMessage.innerText = "Oops! Please try again or WhatsApp 8055492441.";
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});
