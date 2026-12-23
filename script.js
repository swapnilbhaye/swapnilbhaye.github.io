function formSubmitHandler() {
          // Check if the form was actually submitted (prevents triggering on initial load)
          // Note: This relies on the form being the only thing submitted to the iframe.
          const contactForm = document.getElementById('contact-form');
          const successMessage = document.getElementById('contact-success-message');
          
          if (successMessage && contactForm) {
              // Clear the form fields
              contactForm.reset();
      
              // 1. Display the success message
              successMessage.classList.remove('hidden', 'opacity-0');
              successMessage.classList.add('opacity-100');
      
              // 2. Automatically hide the message after 3 seconds
              setTimeout(() => {
                  successMessage.classList.remove('opacity-100');
                  successMessage.classList.add('opacity-0');
                  
                  // Wait for the fade-out transition before hiding completely
                  setTimeout(() => {
                      successMessage.classList.add('hidden');
                  }, 500); 
      
              }, 3000); 
          }
      }

document.addEventListener("DOMContentLoaded", () => {
              const flag = document.getElementById("flag");
              flag.playbackRate = 0.1; // 0.5x speed = slower, smoother waving
              });

const form = document.getElementById("contact-form");
        const statusEl = document.getElementById("form-status");
        let timeoutId = null; // Variable to hold the timeout ID
        
        // Function to run when the hidden iframe finishes loading after form submission
        function formSubmitHandler() {
            
            // Clear any previous timeout if a new form is submitted quickly
            if (timeoutId) {
                clearTimeout(timeoutId);
            }
        
            // Only run if the form was actually submitted
            if (form.getAttribute('data-submitted')) {
                // 1. Display the success message
                statusEl.textContent = "✅ Message sent successfully!";
                statusEl.style.color = "#10b981"; // Tailwind 'text-green-500' equivalent
                statusEl.className = "success text-center";
                form.reset();
                form.removeAttribute('data-submitted'); // Reset flag
                
                // 2. Set a timeout to clear the message after 10 seconds (10000 milliseconds)
                timeoutId = setTimeout(() => {
                    statusEl.textContent = ""; // Clear the text
                    statusEl.style.color = "";  // Clear the color
                    statusEl.className = "";    // Clear the class
                }, 10000); // 10 seconds
            }
        }
        
        form.addEventListener('submit', function() {
            // Clear the status text immediately before submitting a new form
            statusEl.textContent = "";
            
            // Set a flag and show a waiting message before submission
            form.setAttribute('data-submitted', 'true');
            statusEl.textContent = "⏳ Sending message...";
            statusEl.style.color = "#3b82f6"; // Tailwind 'text-blue-500' equivalent
            statusEl.className = "text-center";
        	});

// Save original console.warn
        const originalWarn = console.warn;
        
        // Silence THREE.js length warning
        console.warn = function(msg, ...args) {
         if (typeof msg === 'string' && msg.includes('THREE.BufferAttribute: .length')) {
           		return; // ignore this warning
         	}
         		originalWarn(msg, ...args); // log other warnings normally
        	};

new Typed(".typing-text", {
         	strings: ["Electronics Engineer", "Ethical Hacker", "Penetration Tester", "Security Researcher", "Reverse Engineering Enthusiast", "Bug Hunter", "Defronix Certified Junior Security Professional", "Machine Maintenance Professional", "CNC Machine Troubleshooter", "@NASA Hall Of Fame", "@UNESCO Hall Of Fame", "@WHO Hall of Fame", "@NOKIA Hall of Fame"],
         	typeSpeed: 80,
         	backSpeed: 50,
         	loop: true
        });

// Get references to DOM elements
        const loadingBar = document.getElementById('loading-bar');
        const percentageText = document.getElementById('percentage');
        const statusText = document.getElementById('status-text');
        const preloader = document.getElementById('preloader');
        let progress = 0;
        const intervalDuration = 50; // Update every 50ms for smooth animation
        
        /**
         * Simulates the loading process from 0% to 100%.
         */
        function startLoadingSimulation() {
            const loadingInterval = setInterval(() => {
                // Determine the increment amount (faster at the start, slower near the end)
                let increment = 1;
                if (progress < 25) {
                    increment = Math.floor(Math.random() * 3) + 1; // 1-3
                } else if (progress < 70) {
                    increment = Math.floor(Math.random() * 2) + 1; // 1-2
                } else {
                    increment = 1;
                }
                progress += increment;
                // Ensure progress doesn't exceed 100
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(loadingInterval);
                    onLoadingComplete();
                }
                // Update the UI
                loadingBar.style.width = `${progress}%`;
                percentageText.textContent = `${progress}%`;
                // Update status text based on progress
                if (progress < 30) {
                    statusText.innerHTML = '<span class="text-cyan-400">CHECKING</span><span class="text-pink-400 ml-2"> TARGET...</span>';
                } else if (progress < 60) {
                    statusText.innerHTML = '<span class="text-cyan-400">TRANSFERRING</span><span class="text-pink-400 ml-2"> DATA...</span>';
                } else if (progress < 99) {
                    statusText.innerHTML = '<span class="text-cyan-400">EXECUTING</span><span class="text-pink-400 ml-2"> PAYLOADS...</span>';
                } else {
                    statusText.innerHTML = '<span class="text-green-400">EXPLOIT</span><span class="text-yellow-400 ml-2"> COMPLETED.</span>';
                }
        
            }, intervalDuration);
        }
        
        /**
         * Handles the final state once loading is finished.
         */
        function onLoadingComplete() {
            // Optional: Wait a moment before fading out
            setTimeout(() => {
                preloader.style.opacity = '0';
                // Wait for the fade-out transition to finish before setting display: none
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 500); // Matches the CSS transition duration
            }, 500); // Wait 0.5s at 100%
        }
        
        // Start the simulation when the page loads
        document.addEventListener('DOMContentLoaded', startLoadingSimulation);

// Initialize AOS
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true
        });
        
        // Initialize Vanta.js
        let vantaEffect = null;
        const vantaOptions = () => {
            const dark = document.documentElement.classList.contains('dark');
            const options = {
                el: "#vanta-bg",
                mouseControls: true,
                touchControls: true,
                gyroControls: false,
                minHeight: 200.00,
                minWidth: 200.00,
                scale: 1.00,
                scaleMobile: 1.00,
                backgroundColor: dark ? 0x0b1120 : 0xffffff,
                birdSize: 1.50,
                wingSpan: 14.00,
                separation: 67.00,
                alignment: 42.00,
                cohesion: 41.00,
                quantity: 3.00
            };
            if (dark) {
                options.color1 = 0x818cf8;
                options.color2 = 0x38bdf8;
            }
            return options;
        };
        if (window.VANTA) {
            vantaEffect = VANTA.BIRDS(vantaOptions());
        }
        // Initialize Feather Icons
        feather.replace();
        
        // Mobile Menu Toggle
        const menuBtn = document.getElementById('menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            if (mobileMenu.classList.contains('hidden')) {
                feather.replace();
            } else {
                feather.replace();
            }
        });
        
        // Close mobile menu when clicking a link
        document.querySelectorAll('#mobile-menu a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
        
        // Back to Top Button
        const backToTopButton = document.getElementById('back-to-top');
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.remove('opacity-0', 'invisible');
                backToTopButton.classList.add('opacity-100', 'visible');
            } else {
                backToTopButton.classList.remove('opacity-100', 'visible');
                backToTopButton.classList.add('opacity-0', 'invisible');
            }
        });
        
        backToTopButton.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
        
        // Wallpaper Carousel
        const carouselContainer = document.querySelector('.carousel-container');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const slides = carouselContainer.querySelectorAll('img');
        let currentSlide = 0;
        
        const updateCarousel = () => {
            carouselContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
        };
        
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % slides.length;
            updateCarousel();
        });
        
        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            updateCarousel();
        });
        
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();  
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

// Hook the hidden iframe load event instead of the inline onload attribute.
const hiddenIframe = document.getElementById('hidden-iframe');
if (hiddenIframe) {
    hiddenIframe.addEventListener('load', formSubmitHandler);
}


// 3D tilt effect for cards and the hero image.
(function initTilt3D() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover)').matches) return;

    const cards = document.querySelectorAll('.trophy, .experience-card, .project-card');
    const maxTilt = 10;

    cards.forEach((card) => {
        card.classList.add('tilt-3d');
        const inner = card.querySelector('img, h3');
        if (inner) inner.classList.add('tilt-pop');

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const rotateY = (x - 0.5) * maxTilt * 2;
            const rotateX = (0.5 - y) * maxTilt * 2;
            card.style.transform =
                `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(14px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    const heroImg = document.querySelector('#home img.floating');
    if (heroImg) {
        const wrapper = heroImg.parentElement;
        wrapper.classList.add('hero-3d');
        wrapper.addEventListener('mousemove', (e) => {
            const rect = wrapper.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const rotateY = (x - 0.5) * 16;
            const rotateX = (0.5 - y) * 16;
            wrapper.style.transform =
                `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
        });
        wrapper.addEventListener('mouseleave', () => {
            wrapper.style.transform = '';
        });
    }
})();

// Dark / light mode toggle
(function initThemeToggle() {
    const root = document.documentElement;
    const toggles = document.querySelectorAll('.theme-toggle');
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    const isDark = () => root.classList.contains('dark');

    const syncThemeUI = () => {
        const dark = isDark();
        toggles.forEach((btn) => {
            btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
            btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
        });
        if (themeMeta) {
            themeMeta.setAttribute('content', dark ? '#0b1120' : '#1a1a2e');
        }
    };

    const applyTheme = (dark) => {
        root.classList.toggle('dark', dark);
        try {
            localStorage.setItem('theme', dark ? 'dark' : 'light');
        } catch (e) {
            // localStorage may be blocked; the theme still changes for this visit.
        }
        syncThemeUI();
        if (window.VANTA && document.getElementById('vanta-bg')) {
            if (vantaEffect && typeof vantaEffect.destroy === 'function') {
                vantaEffect.destroy();
            }
            vantaEffect = VANTA.BIRDS(vantaOptions());
        }
    };

    toggles.forEach((btn) => {
        btn.addEventListener('click', () => {
            applyTheme(!isDark());
        });
    });

    syncThemeUI();
})();
