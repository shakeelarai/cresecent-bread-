// Crescent Bread Website JavaScript

// Hamburger Menu Functions
function Togglebar() {
    const rightside = document.getElementById('rightside');
    const menubar = document.querySelector('.menubar');
    
    if (rightside.style.display === 'none' || rightside.style.display === '') {
        rightside.style.display = 'block';
        menubar.style.display = 'none';
    } else {
        rightside.style.display = 'none';
        menubar.style.display = 'block';
    }
}

function Hidemenu() {
    const rightside = document.getElementById('rightside');
    const menubar = document.querySelector('.menubar');
    
    rightside.style.display = 'none';
    menubar.style.display = 'block';
}

// Close mobile menu when nav link is clicked
function closeMobileMenu() {
    const rightside = document.getElementById('rightside');
    const menubar = document.querySelector('.menubar');
    
    if (window.innerWidth <= 991) {
        rightside.style.display = 'none';
        menubar.style.display = 'block';
    }
}

// Lazy loading optimization function
function optimizeLazyLoading() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        lazyImages.forEach(img => img.classList.add('loaded'));
    }
}

// Performance optimization: Initialize website when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Use requestIdleCallback for non-critical initialization
    if ('requestIdleCallback' in window) {
        requestIdleCallback(initializeCriticalFeatures);
    } else {
        setTimeout(initializeCriticalFeatures, 0);
    }
});

function initializeCriticalFeatures() {
    // Optimize lazy loading images
    optimizeLazyLoading();
    
    // Initialize: Show contact section on home page by default
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
        contactSection.classList.remove('d-none');
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    const navIcons = document.querySelectorAll('.navicon[href^="#"]');
    
    // Handle both nav-link and navicon clicks
    [...navLinks, ...navIcons].forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Close mobile menu if open
                closeMobileMenu();
                
                // Hide all sections that should be hidden by default
                const sectionsToHide = ['#about', '#operations', '#careers'];
                sectionsToHide.forEach(sectionId => {
                    const section = document.querySelector(sectionId);
                    if (section && sectionId !== targetId) {
                        section.classList.add('d-none');
                    }
                });
                
                // Show the target section
                targetSection.classList.remove('d-none');
                
                // Show contact section on home page and contact page
                const contactSection = document.querySelector('#contact');
                if (targetId === '#home' || targetId === '#contact') {
                    contactSection.classList.remove('d-none');
                } else {
                    contactSection.classList.add('d-none');
                }
                
                // Scroll to the section
                const headerHeight = document.querySelector('.Navbar-Menu').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Active navigation highlighting
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
        
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }
    
    // Update active navigation on scroll
    window.addEventListener('scroll', updateActiveNav);
    
    // Hero Slider functionality
    let currentSlideIndex = 0;
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    const totalSlides = slides.length;
    
    // Auto-slide functionality
    setInterval(() => {
        changeSlide(1);
    }, 5000); // Change slide every 5 seconds
    
    // Product Category Filtering
    const categoryButtons = document.querySelectorAll('.category-btn');
    const productItems = document.querySelectorAll('.product-item');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            
            // Filter products
            productItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Header background change on scroll
    const header = document.querySelector('.header-section');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = '#ffffff';
            header.style.backdropFilter = 'none';
        }
    });
    
    
    
    
    
    // Cake Product Modal Functionality
    const cakeModal = document.getElementById('cakeModal');
    const cakeModalClose = document.querySelector('.cake-modal-close');
    const cakeOrderBtn = document.querySelector('.cake-order-btn');
    
    // Cake product data
    const cakeProducts = {
        'Butter Cake': {
            image: 'cake2.jpeg',
            description: 'Rich and creamy butter cake with a soft, moist texture. Perfect for any occasion with its classic buttery flavor that melts in your mouth.',
            weight: '150 gram',
            pieces: '6'
        },
        'Chocolate Cake': {
            image: 'cake1.jpeg',
            description: 'Decadent chocolate cake with rich cocoa flavor. A chocolate lover\'s dream with smooth texture and irresistible taste.',
            weight: '150 gram',
            pieces: '6'
        },
        'Vanilla Cake': {
            image: 'cake3.jpeg',
            description: 'Classic vanilla cake with pure vanilla essence. Light, fluffy, and perfectly sweet with a delicate vanilla aroma.',
            weight: '150 gram',
            pieces: '6'
        },
        'Strawberry Cake': {
            image: 'cake4.jpeg',
            description: 'Fresh strawberry cake with real fruit flavor. Sweet and fruity with a delightful strawberry taste that\'s perfect for any celebration.',
            weight: '150 gram',
            pieces: '6'
        }
    };
    
    // Add click event listeners to all cake product images
    const cakeImages = document.querySelectorAll('.product-item[data-category="cakes"] .product-image img');
    console.log('Found cake images:', cakeImages.length);
    
    cakeImages.forEach((img, index) => {
        console.log(`Setting up cake image ${index}:`, img.alt);
        img.style.cursor = 'pointer';
        img.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Cake image clicked:', this.alt);
            const productName = this.alt;
            openCakeModal(productName);
        });
    });
    
    // Function to open cake modal
    function openCakeModal(productName) {
        console.log('Opening modal for:', productName);
        const product = cakeProducts[productName];
        if (product) {
            document.getElementById('cakeModalImage').src = product.image;
            document.getElementById('cakeModalTitle').textContent = productName;
            document.getElementById('cakeModalDescription').textContent = product.description;
            document.getElementById('cakeModalWeight').textContent = product.weight;
            document.getElementById('cakeModalPieces').textContent = product.pieces;
            
            cakeModal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
            
            // Mobile-specific optimizations
            if (window.innerWidth <= 768) {
                // Scroll to top of modal on mobile
                setTimeout(() => {
                    cakeModal.scrollTop = 0;
                }, 100);
            }
            } else {
            console.log('Product not found:', productName);
        }
    }
    
    // Make function globally accessible
    window.openCakeModal = openCakeModal;
    
    // Simple backup function
    window.openCakeModalSimple = function(productName) {
        document.getElementById('cakeModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    };
    
    // All Products Modal Functionality
    const allProducts = {
        // Bread Products
        'Plain Bread': {
            image: 'breadc1.png',
            description: 'Fresh and soft plain bread made with premium ingredients. Perfect for daily use with a light, airy texture and delicious taste.',
            weight: '400 gram',
            pieces: '1 loaf'
        },
        'Milk Bread': {
            image: 'breadc2.png',
            description: 'Rich and creamy milk bread with added milk for extra softness and flavor. A perfect choice for breakfast and snacks.',
            weight: '400 gram',
            pieces: '1 loaf'
        },
        'Whole Wheat Bread': {
            image: 'breadc3.png',
            description: 'Healthy whole wheat bread packed with fiber and nutrients. Made with 100% whole wheat flour for a nutritious choice.',
            weight: '400 gram',
            pieces: '1 loaf'
        },
        
        // Buns Products
        'Burger Bun': {
            image: 'burgerbun1.png',
            description: 'Soft and fluffy burger buns perfect for your homemade burgers. Made with premium flour for the best taste and texture.',
            weight: '80 gram',
            pieces: '4 pieces'
        },
        'Hot Dog Bun': {
            image: 'burderbun2.png',
            description: 'Classic hot dog buns with a soft texture and perfect size. Ideal for hot dogs, sausages, and other fillings.',
            weight: '60 gram',
            pieces: '4 pieces'
        },
        // Rusk Products
        'Plain Rusk': {
            image: 'rusk.png',
            description: 'Crispy and crunchy plain rusk made from premium bread. Perfect for tea time with a satisfying crunch and mild flavor.',
            weight: '200 gram',
            pieces: '12 pieces'
        },
        // Paratha Products
        'Plain Paratha': {
            image: 'paratha1.png',
            description: 'Soft and flaky plain paratha made with traditional methods. Perfect for breakfast or as a side with any meal.',
            weight: '150 gram',
            pieces: '4 pieces'
        },
        'Aloo Paratha': {
            image: 'paratha2.png',
            description: 'Delicious aloo paratha filled with spiced potato mixture. A popular breakfast choice with authentic flavors.',
            weight: '150 gram',
            pieces: '4 pieces'
        },
        'Chicken Paratha': {
            image: 'png3.png',
            description: 'Tasty chicken paratha with seasoned chicken filling. Perfect for a protein-rich meal with great taste.',
            weight: '150 gram',
            pieces: '4 pieces'
        },
        'Beef Paratha': {
            image: 'png4.png',
            description: 'Rich beef paratha with flavorful beef filling. A hearty choice for meat lovers with authentic taste.',
            weight: '150 gram',
            pieces: '4 pieces'
        }
    };
    
    
    // Function to open product modal for all products
    window.openProductModal = function(productName) {
        console.log('Opening product modal for:', productName);
        
        // Show the modal
        document.getElementById('cakeModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Update content if product exists
        const product = allProducts[productName];
        if (product) {
            document.getElementById('cakeModalImage').src = product.image;
            document.getElementById('cakeModalTitle').textContent = productName;
            document.getElementById('cakeModalDescription').textContent = product.description;
            document.getElementById('cakeModalWeight').textContent = product.weight;
            document.getElementById('cakeModalPieces').textContent = product.pieces;
        }
        
        // Mobile-specific optimizations
        if (window.innerWidth <= 768) {
            // Scroll to top of modal on mobile
            setTimeout(() => {
                document.getElementById('cakeModal').scrollTop = 0;
            }, 100);
        }
    };
    
    // Close modal functions
    function closeCakeModal() {
        cakeModal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
    
    // Mobile-friendly modal close on background tap
    cakeModal.addEventListener('click', function(e) {
        if (e.target === cakeModal) {
            closeCakeModal();
        }
    });
    
    // Touch-friendly close button
    const closeBtn = document.querySelector('.cake-modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeCakeModal);
        
        // Add touch feedback for mobile
        closeBtn.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.9)';
        });
        
        closeBtn.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    }
    
    // Event listeners for closing modal
    cakeModalClose.addEventListener('click', closeCakeModal);
    
    cakeModal.addEventListener('click', function(e) {
        if (e.target === cakeModal) {
            closeCakeModal();
        }
    });
    
    // Order button functionality
    cakeOrderBtn.addEventListener('click', function() {
        const productName = document.getElementById('cakeModalTitle').textContent;
        showNotification(`${productName} added to cart!`, 'success');
        closeCakeModal();
        
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && cakeModal.style.display === 'block') {
            closeCakeModal();
        }
    });
    
    
    // Product data
    window.products = {
        1: { name: 'Milk Bread', price: 80 },
        2: { name: 'Whole Wheat', price: 90 },
        3: { name: 'Multigrain', price: 100 }
    };
    
    // Initialize hero slider
    initHeroSlider();
    
    // Certificate image click functionality
    const clickableCerts = document.querySelectorAll('.clickable-cert');
    console.log('Found clickable certs:', clickableCerts.length);
    
    clickableCerts.forEach((cert, index) => {
        console.log(`Setting up cert ${index}:`, cert);
        cert.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Cert clicked:', this);
            const certUrl = this.getAttribute('data-cert-url');
            console.log('Cert URL:', certUrl);
            if (certUrl && certUrl.trim() !== '') {
                // Open certificate image in a new tab
                console.log('Opening:', certUrl);
                window.open(certUrl, '_blank');
            } else {
                // Show notification if URL not set
                console.log('No URL set');
                showNotification('Certificate image URL not set yet', 'info');
            }
        });
    });
    
    // Navigation system with HoReCa and Careers section handling
    (function setupNavigation() {
        // Get all sections
        const homeSections = document.querySelectorAll('#home, #products, #contact');
        const aboutSection = document.querySelector('#about');
        const horecaSection = document.querySelector('#operations');
        const careersSection = document.querySelector('#careers');
        
        function hideAllSections() {
            homeSections.forEach(section => {
                if (section) {
                    section.classList.add('d-none');
                }
            });
            // Also hide special sections
            if (aboutSection) {
                aboutSection.classList.add('d-none');
            }
            if (horecaSection) {
                horecaSection.classList.add('d-none');
            }
            if (careersSection) {
                careersSection.classList.add('d-none');
            }
        }
        
        function showAllSections() {
            homeSections.forEach(section => {
                if (section) {
                    section.classList.remove('d-none');
                }
            });
            // Hide special sections when showing home
            if (aboutSection) {
                aboutSection.classList.add('d-none');
            }
            if (horecaSection) {
                horecaSection.classList.add('d-none');
            }
            if (careersSection) {
                careersSection.classList.add('d-none');
            }
        }
        
        function showHoReCa() {
            hideAllSections();
            if (horecaSection) {
                horecaSection.classList.remove('d-none');
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        function showAbout() {
            hideAllSections();
            if (aboutSection) {
                aboutSection.classList.remove('d-none');
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        function showCareers() {
            hideAllSections();
            if (careersSection) {
                careersSection.classList.remove('d-none');
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        function showHome() {
            showAllSections();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        // Handle all navigation links
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                
                // Close mobile menu if open - Enhanced version
                const navbarCollapse = document.querySelector('.navbar-collapse');
                const navbarToggler = document.querySelector('.navbar-toggler');
                
                // Check if menu is open and close it
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    // Use Bootstrap's collapse method to close
                    if (typeof bootstrap !== 'undefined' && bootstrap.Collapse) {
                        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                            toggle: false
                        });
                        bsCollapse.hide();
                    } else {
                        // Fallback: manually close the menu
                        navbarCollapse.classList.remove('show');
                        navbarToggler.setAttribute('aria-expanded', 'false');
                        navbarToggler.classList.add('collapsed');
                    }
                }
                
                // Handle different navigation targets
                if (targetId === '#about') {
                    // Show About section only
                    showAbout();
                } else if (targetId === '#operations') {
                    // Show HoReCa section only
                    showHoReCa();
                } else if (targetId === '#careers') {
                    // Show Careers section only
                    showCareers();
                } else {
                    // Show home page sections
                    showHome();
                    
                    // Scroll to specific section if not home
                    if (targetId !== '#home') {
                        const targetSection = document.querySelector(targetId);
                        if (targetSection) {
                            const headerHeight = document.querySelector('.header-section').offsetHeight;
                            const targetPosition = targetSection.offsetTop - headerHeight;
                            
                            window.scrollTo({
                                top: targetPosition,
                                behavior: 'smooth'
                            });
                        }
                    }
                }
            });
        });

        // Handle logo click to show home
        const logoLink = document.querySelector('.navbar-brand');
        if (logoLink) {
            logoLink.addEventListener('click', function(e) {
                e.preventDefault();
                showHome();
            });
        }
    })();

}; // end DOMContentLoaded


// Hero Slider Functions
let currentSlideIndex = 0;
let slideInterval;

function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0) return;
    
    // Auto-slide functionality
    function nextSlide() {
        currentSlideIndex = (currentSlideIndex + 1) % slides.length;
        showSlide(currentSlideIndex + 1);
    }
    
    // Start auto-slide every 5 seconds
    slideInterval = setInterval(nextSlide, 5000);
    
    // Pause on hover
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        heroSection.addEventListener('mouseleave', () => {
            slideInterval = setInterval(nextSlide, 5000);
        });
    }
}

function currentSlide(n) {
    showSlide(n);
    currentSlideIndex = n - 1;
    
    // Reset auto-slide timer
    clearInterval(slideInterval);
    slideInterval = setInterval(() => {
        currentSlideIndex = (currentSlideIndex + 1) % 3;
        showSlide(currentSlideIndex + 1);
    }, 5000);
}

function showSlide(n) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    
    // Hide all slides
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Show current slide
    if (slides[n - 1]) {
        slides[n - 1].classList.add('active');
    }
    if (dots[n - 1]) {
        dots[n - 1].classList.add('active');
    }
}

// Map initialization
document.addEventListener('DOMContentLoaded', function () {
    // Wait for Leaflet to load
    function initMap() {
        const mapElement = document.getElementById('map');
        if (!mapElement) return;
        
        if (typeof L === 'undefined') {
            setTimeout(initMap, 100);
            return;
        }
        
        // Clear any existing content
        mapElement.innerHTML = '';
        
        // Initialize map with proper settings
        var map = L.map('map', { 
            scrollWheelZoom: false,
            zoomControl: true,
            attributionControl: false,
            touchZoom: true,
            doubleClickZoom: true,
            boxZoom: false,
            keyboard: false,
            dragging: true
        }).setView([31.4504, 73.1350], 16);
        
        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: ''
        }).addTo(map);

        // Brand location (Crescent Bread) and Google Maps deep-link
        const brandCoords = [31.4504, 73.1350];
        const brandName = 'Crescent Bread Factory';
        const brandAddress = 'Sanat Singh Road, Lahore - Sheikhupura <br>- Faisalabad Rd, Ahmedabad, Faisalabad, <br>38000, Pakistan';
        const googleMapsUrl = 'https://maps.app.goo.gl/84FxTec7hE8FDoUBA';

        // Add marker and center map
        const marker = L.marker(brandCoords, { title: brandName }).addTo(map);
        map.setView(brandCoords, 16);
        
            
        // Add click event to marker to open Google Maps
        marker.on('click', function() {
            window.open(googleMapsUrl, '_blank');
        });

        // Always show complete location name on the map as a horizontal label
        const labelHtml = `<div><strong>${brandName}</strong><br>${brandAddress}<br><a href="${googleMapsUrl}" target="_blank" style="color:#dc3545;text-decoration:underline;font-weight:bold;">📍 Open in Google Maps</a></div>`;
        marker.bindTooltip(labelHtml, {
            permanent: true,
            direction: 'top',
            offset: [0, -28],
            className: 'cb-label',
            opacity: 1
        }).openTooltip();
            
        // Robustly fix initial grey/offset map by refreshing after layout
        const refreshMap = () => {
            map.invalidateSize(true);
            map.setView(marker.getLatLng(), map.getZoom());
        };

        // Mobile-specific optimizations
        const isMobile = window.innerWidth <= 768;
        const isIPhone = /iPhone|iPad|iPod/.test(navigator.userAgent);
        
        if (isMobile) {
            // Adjust zoom level for mobile
            map.setZoom(15);
            // Enable touch interactions
            map.options.touchZoom = true;
            map.options.doubleClickZoom = true;
        }
        
        // iPhone-specific optimizations
        if (isIPhone) {
            // Force hardware acceleration for iPhone
            mapElement.style.webkitTransform = 'translateZ(0)';
            mapElement.style.transform = 'translateZ(0)';
            
            // Adjust zoom for iPhone
            map.setZoom(14);
            
            // Force map refresh for iPhone
            setTimeout(() => {
                map.invalidateSize(true);
                map.setView(brandCoords, 14);
            }, 500);
        }

        // After initial layout
        map.whenReady(() => setTimeout(refreshMap, 0));
        // After window load
        window.addEventListener('load', () => setTimeout(refreshMap, 0));
        // On container resize
        if (window.ResizeObserver) {
            const ro = new ResizeObserver(() => refreshMap());
            ro.observe(mapElement);
        }
        
        // Handle orientation change on mobile
        window.addEventListener('orientationchange', () => {
            setTimeout(refreshMap, 500);
        });
        
        // Handle window resize for responsive behavior
        window.addEventListener('resize', () => {
            setTimeout(refreshMap, 100);
        });
        
        // iPhone-specific event handlers
        if (isIPhone) {
            // Handle iPhone viewport changes
            window.addEventListener('resize', () => {
                setTimeout(() => {
                    map.invalidateSize(true);
                    map.setView(brandCoords, 14);
                }, 300);
            });
            
            // Force map refresh when page becomes visible (iPhone Safari)
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden) {
                    setTimeout(() => {
                        map.invalidateSize(true);
                        map.setView(brandCoords, 14);
                    }, 200);
                }
            });
        }
    }
    
    // Initialize map
    initMap();
});

  function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    const emailInput = document.getElementById('emailInput');
    const successMessage = document.getElementById('successMessage');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (emailInput.value && emailInput.value.includes('@')) {
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Subscribing...';
        submitBtn.disabled = true;

        // Submit to Formspree
        fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: {
            'Accept': 'application/json'
          }
        })
        .then(response => {
          if (response.ok) {
        successMessage.style.display = 'block';
        successMessage.style.color = '#28a745';
        successMessage.style.fontWeight = 'bold';
        successMessage.style.marginTop = '10px';
            successMessage.textContent = 'Thank you for subscribing!';
        form.style.display = 'none';

        setTimeout(function () {
          form.style.display = 'block';
          successMessage.style.display = 'none';
          emailInput.value = '';
            }, 5000);
          } else {
            throw new Error('Network response was not ok');
          }
        })
        .catch(error => {
          successMessage.style.display = 'block';
          successMessage.style.color = '#dc3545';
          successMessage.textContent = 'Something went wrong. Please try again.';
          successMessage.style.fontWeight = 'bold';
          successMessage.style.marginTop = '10px';

          setTimeout(function () {
            successMessage.style.display = 'none';
        }, 3000);
        })
        .finally(() => {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        });
      } else {
        successMessage.style.display = 'block';
        successMessage.style.color = '#dc3545';
        successMessage.textContent = 'Please enter a valid email address.';
        successMessage.style.fontWeight = 'bold';
        successMessage.style.marginTop = '10px';

        setTimeout(function () {
          successMessage.style.display = 'none';
        }, 3000);
      }
    });
  }

  // Hero Slider Functions
  function changeSlide(direction) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    const totalSlides = slides.length;
    
    // Remove active class from current slide and dot
    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');
    
    // Calculate new slide index
    currentSlideIndex += direction;
    
    // Handle wrap-around
    if (currentSlideIndex >= totalSlides) {
      currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
      currentSlideIndex = totalSlides - 1;
    }
    
    // Add active class to new slide and dot
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
  }

  function currentSlide(slideNumber) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    const totalSlides = slides.length;
    
    // Remove active class from all slides and dots
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Set current slide index
    currentSlideIndex = slideNumber - 1;
    
    // Add active class to selected slide and dot
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
  }

  // Make functions global
  window.changeSlide = changeSlide;
  window.currentSlide = currentSlide;

  // Contact Form Functionality
  function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    const successMessage = document.getElementById('contactSuccessMessage');
    const errorMessage = document.getElementById('contactErrorMessage');

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Show loading state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      // Hide previous messages
      successMessage.style.display = 'none';
      errorMessage.style.display = 'none';

      // Submit to Formspree
      fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: {
          'Accept': 'application/json'
        }
      })
      .then(response => {
        if (response.ok) {
          successMessage.style.display = 'block';
          contactForm.reset();
        } else {
          throw new Error('Network response was not ok');
        }
      })
      .catch(error => {
        errorMessage.style.display = 'block';
      })
      .finally(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      });
    });
  }


  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initNewsletter();
      initContactForm();
    });
  } else {
    initNewsletter();
    initContactForm();
  }

// Hide loading indicator when page is fully loaded
window.addEventListener('load', function() {
    const loadingIndicator = document.getElementById('loadingIndicator');
    if (loadingIndicator) {
        loadingIndicator.style.opacity = '0';
        loadingIndicator.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            loadingIndicator.style.display = 'none';
        }, 500);
    }
});

// Mobile Menu Auto-Close Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Function to close mobile menu
    function closeMobileMenu() {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        const navbarToggler = document.querySelector('.navbar-toggler');
        
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            // Use Bootstrap's collapse method if available
            if (typeof bootstrap !== 'undefined' && bootstrap.Collapse) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                } else {
                    const newCollapse = new bootstrap.Collapse(navbarCollapse, {
                        toggle: false
                    });
                    newCollapse.hide();
                }
            } else {
                // Fallback: manually close the menu
                navbarCollapse.classList.remove('show');
                if (navbarToggler) {
                    navbarToggler.setAttribute('aria-expanded', 'false');
                    navbarToggler.classList.add('collapsed');
                }
            }
        }
    }
    
    // Add click event listeners to all navigation links
    const allNavLinks = document.querySelectorAll('.navbar-nav .nav-link');
    allNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Small delay to ensure smooth transition
            setTimeout(closeMobileMenu, 100);
        });
    });
    
    // Also close menu when clicking outside
    document.addEventListener('click', function(e) {
        const navbar = document.querySelector('.navbar');
        const navbarCollapse = document.querySelector('.navbar-collapse');
        
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            if (!navbar.contains(e.target)) {
                closeMobileMenu();
            }
        }
    });
});

