document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. MOBILE MENU TOGGLE
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const menuIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        if (navMenu.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-xmark');
        } else {
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        });
    });

    // Dropdown submenu toggles for mobile view
    const dropdownLinks = document.querySelectorAll('.nav-menu .nav-item');
    dropdownLinks.forEach(item => {
        const link = item.querySelector('.nav-link');
        const submenu = item.querySelector('.dropdown-menu');
        
        if (submenu) {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    item.classList.toggle('active');
                }
            });
        }
    });

    // Sticky Navbar on Scroll
    const headerNav = document.getElementById('header-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            headerNav.classList.add('sticky');
        } else {
            headerNav.classList.remove('sticky');
        }
    });

    // ==========================================
    // 2. HERO SLIDER LOGIC
    // ==========================================
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    let currentSlide = 0;
    let sliderInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        currentSlide = (index + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function startAutoplay() {
        stopAutoplay();
        sliderInterval = setInterval(nextSlide, 6000);
    }

    function stopAutoplay() {
        if (sliderInterval) clearInterval(sliderInterval);
    }

    nextBtn.addEventListener('click', () => {
        nextSlide();
        startAutoplay();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        startAutoplay();
    });

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            startAutoplay();
        });
    });

    // Start autoplay initially
    startAutoplay();

    // ==========================================
    // 3. STATS COUNT-UP ANIMATION
    // ==========================================
    const statsSection = document.getElementById('stats');
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    function animateStats() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const suffix = stat.querySelector('span') ? stat.querySelector('span').innerText : '';
            let count = 0;
            const duration = 2000; // 2 seconds animation
            const stepTime = Math.max(Math.floor(duration / target), 15);
            
            const timer = setInterval(() => {
                count += Math.ceil(target / (duration / stepTime));
                if (count >= target) {
                    count = target;
                    clearInterval(timer);
                }
                stat.innerHTML = count.toLocaleString() + `<span>${suffix}</span>`;
            }, stepTime);
        });
    }

    // Intersection Observer for stats
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                animateStats();
                statsAnimated = true;
            }
        });
    }, { threshold: 0.3 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // ==========================================
    // 4. PROGRAM FILTER LOGIC
    // ==========================================
    const filterTabs = document.querySelectorAll('.filter-tab');
    const dropdownFilterItems = document.querySelectorAll('.dropdown-menu a');
    const programCards = document.querySelectorAll('.program-card');

    function filterPrograms(category) {
        programCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            if (category === 'all' || cardCategory === category) {
                card.style.display = 'flex';
                // Trigger smooth fade-in
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }

    // Tab Clicks
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const category = tab.getAttribute('data-filter');
            filterPrograms(category);
        });
    });

    // Nav Dropdown Clicks (triggers filter on colleges section)
    dropdownFilterItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const category = item.getAttribute('data-filter');
            if (category) {
                // Update active class on tab
                filterTabs.forEach(t => {
                    if (t.getAttribute('data-filter') === category) {
                        t.click();
                    }
                });
            }
        });
    });

    // ==========================================
    // 5. PLACEMENT CHART FILL ANIMATION
    // ==========================================
    const placementSection = document.getElementById('placements');
    const chartBars = document.querySelectorAll('.chart-bar-fill');
    let chartAnimated = false;

    function animateChart() {
        chartBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
        });
    }

    const chartObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !chartAnimated) {
                animateChart();
                chartAnimated = true;
            }
        });
    }, { threshold: 0.3 });

    if (placementSection) {
        chartObserver.observe(placementSection);
    }

    // ==========================================
    // 6. ENQUIRY MODAL POPUP & FORMS
    // ==========================================
    const enquiryModal = document.getElementById('enquiry-modal');
    const modalClose = document.getElementById('modal-close');
    const openEnquiryBtns = document.querySelectorAll('.open-enquiry-btn');
    const toast = document.getElementById('success-toast');

    function openModal() {
        enquiryModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    }

    function closeModal() {
        enquiryModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    openEnquiryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    modalClose.addEventListener('click', closeModal);
    
    // Close modal when clicking on overlay background
    enquiryModal.addEventListener('click', (e) => {
        if (e.target === enquiryModal) {
            closeModal();
        }
    });

    // Toast Notification helper
    function showSuccessToast() {
        toast.classList.add('active');
        setTimeout(() => {
            toast.classList.remove('active');
        }, 4000);
    }

    // Form Submission Actions (Quick Form & Modal Form & Newsletter)
    const quickForm = document.getElementById('quick-enquiry-form');
    const modalForm = document.getElementById('modal-enquiry-form');
    const newsletterForm = document.getElementById('newsletter-form');

    if (quickForm) {
        quickForm.addEventListener('submit', (e) => {
            e.preventDefault();
            quickForm.reset();
            showSuccessToast();
        });
    }

    if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            closeModal();
            modalForm.reset();
            showSuccessToast();
        });
    }

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            newsletterForm.reset();
            toast.querySelector('span').innerText = "Subscribed to newsletter successfully!";
            showSuccessToast();
            // Restore default text after toast finishes
            setTimeout(() => {
                toast.querySelector('span').innerText = "Thank you! Your enquiry has been received successfully.";
            }, 4500);
        });
    }

    // ==========================================
    // 7. FAQ ACCORDION LOGIC
    // ==========================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(faq => faq.classList.remove('active'));
            
            // Toggle clicked item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
});
