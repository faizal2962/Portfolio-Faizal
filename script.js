// Custom Cursor Logic
const cursor = document.getElementById('custom-cursor');
        const interactiveElements = document.querySelectorAll('.nav-interact');
        
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let cursorX = mouseX;
        let cursorY = mouseY;
        
        // Listen to mouse movement
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Smooth Lerp Animation for Cursor
        function animateCursor() {
            // Calculate distance
            const dx = mouseX - cursorX;
            const dy = mouseY - cursorY;
            
            // Lerp factor (adjust for smoothness vs speed)
            cursorX += dx * 0.15;
            cursorY += dy * 0.15;
            
            cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
            
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Hover effect for interactive elements
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hovering');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovering');
            });
        });

        // Hide custom cursor when leaving window
        document.addEventListener('mouseout', (e) => {
            if (e.relatedTarget === null) {
                cursor.style.opacity = '0';
            }
        });
        document.addEventListener('mouseover', () => {
            cursor.style.opacity = '1';
        });

        // Dark / Light Theme Toggle Logic
        const themeToggleBtn = document.getElementById('theme-toggle');
        const themeIcon = document.getElementById('theme-icon');
        const html = document.documentElement;

        // Check Local Storage or System Preference
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            html.classList.add('dark');
            updateIcon(true);
        } else {
            html.classList.remove('dark');
            updateIcon(false);
        }

        themeToggleBtn.addEventListener('click', () => {
            html.classList.toggle('dark');
            const isDark = html.classList.contains('dark');
            
            // Save preference
            localStorage.theme = isDark ? 'dark' : 'light';
            
            updateIcon(isDark);
        });

        function updateIcon(isDark) {
            if (isDark) {
                themeIcon.classList.remove('ph-moon', 'text-slate-700');
                themeIcon.classList.add('ph-sun', 'text-yellow-400');
            } else {
                themeIcon.classList.remove('ph-sun', 'text-yellow-400');
                themeIcon.classList.add('ph-moon', 'text-slate-700');
            }
        }

        // === BIODATA SLIDER LOGIC ===
        const sliderTrack = document.getElementById('biodata-slider');
        const btnPrev = document.getElementById('slider-prev');
        const btnNext = document.getElementById('slider-next');
        const dots = document.querySelectorAll('.slider-dot');
        let currentSlide = 0;
        const totalSlides = 2;

        function updateSlider() {
            sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Update dots
            dots.forEach((dot, index) => {
                if(index === currentSlide) {
                    dot.classList.add('bg-primary-dark', 'dark:bg-primary-light', 'w-4');
                    dot.classList.remove('bg-gray-300', 'dark:bg-slate-600', 'w-2');
                } else {
                    dot.classList.remove('bg-primary-dark', 'dark:bg-primary-light', 'w-4');
                    dot.classList.add('bg-gray-300', 'dark:bg-slate-600', 'w-2');
                }
            });
        }

        if(btnNext && btnPrev) {
            btnNext.addEventListener('click', () => {
                currentSlide = (currentSlide + 1) % totalSlides;
                updateSlider();
            });
            
            btnPrev.addEventListener('click', () => {
                currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
                updateSlider();
            });
            
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    currentSlide = index;
                    updateSlider();
                });
            });
        }

        // === EXPERIENCE ACCORDION LOGIC ===
        const expCards = document.querySelectorAll('.exp-card');
        
        expCards.forEach(card => {
            card.addEventListener('click', function() {
                this.classList.toggle('active');
            });
        });

        // === ORGANIZATION TIMELINE DRAG TO SCROLL LOGIC ===
        const orgTimeline = document.getElementById('org-timeline');
        let isDown = false;
        let startX;
        let scrollLeft;

        orgTimeline.addEventListener('mousedown', (e) => {
            isDown = true;
            orgTimeline.classList.add('cursor-grabbing');
            orgTimeline.classList.remove('cursor-grab');
            cursor.classList.add('dragging'); // Custom cursor visual update
            startX = e.pageX - orgTimeline.offsetLeft;
            scrollLeft = orgTimeline.scrollLeft;
        });

        orgTimeline.addEventListener('mouseleave', () => {
            isDown = false;
            orgTimeline.classList.remove('cursor-grabbing');
            orgTimeline.classList.add('cursor-grab');
            cursor.classList.remove('dragging');
        });

        orgTimeline.addEventListener('mouseup', () => {
            isDown = false;
            orgTimeline.classList.remove('cursor-grabbing');
            orgTimeline.classList.add('cursor-grab');
            cursor.classList.remove('dragging');
        });

        orgTimeline.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - orgTimeline.offsetLeft;
            const walk = (x - startX) * 2; // Scroll-fast multiplier
            orgTimeline.scrollLeft = scrollLeft - walk;
        });

        // === ACADEMIC PROJECTS TAB LOGIC ===
        const tabBtns = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                tabBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');

                // Get target id
                const targetId = btn.getAttribute('data-target');

                // Hide all contents smoothly
                tabContents.forEach(content => {
                    content.classList.remove('visible');
                    setTimeout(() => {
                        content.classList.remove('active');
                        // Show target content
                        if(content.id === targetId) {
                            content.classList.add('active');
                            // slight delay to allow display:block to apply before animating opacity
                            setTimeout(() => {
                                content.classList.add('visible');
                                // Re-trigger fade-up for items inside if they haven't animated yet
                                const fadeUps = content.querySelectorAll('.fade-up:not(.visible)');
                                fadeUps.forEach(el => observer.observe(el));
                            }, 50);
                        }
                    }, 300); // Wait for transition out
                });
            });
        });

        // === SKILLS TAB LOGIC ===
        const skillTabBtns = document.querySelectorAll('.skill-tab-btn');
        const skillTabContents = document.querySelectorAll('.skill-tab-content');

        skillTabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                skillTabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const targetId = btn.getAttribute('data-target');

                skillTabContents.forEach(content => {
                    content.classList.remove('visible');
                    setTimeout(() => {
                        content.classList.remove('active');
                        if(content.id === targetId) {
                            content.classList.add('active');
                            setTimeout(() => {
                                content.classList.add('visible');
                                const fadeUps = content.querySelectorAll('.fade-up:not(.visible)');
                                fadeUps.forEach(el => observer.observe(el));
                            }, 50);
                        }
                    }, 300);
                });
            });
        });

        // === AWARDS TAB LOGIC ===
        const awardTabBtns = document.querySelectorAll('.award-tab-btn');
        const awardTabContents = document.querySelectorAll('.award-tab-content');

        awardTabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                awardTabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const targetId = btn.getAttribute('data-target');

                awardTabContents.forEach(content => {
                    content.classList.remove('visible');
                    setTimeout(() => {
                        content.classList.remove('active');
                        if(content.id === targetId) {
                            content.classList.add('active');
                            setTimeout(() => {
                                content.classList.add('visible');
                                const fadeUps = content.querySelectorAll('.fade-up:not(.visible)');
                                fadeUps.forEach(el => observer.observe(el));
                            }, 50);
                        }
                    }, 300);
                });
            });
        });

        // === PUBLICATIONS TAB LOGIC ===
        const pubTabBtns = document.querySelectorAll('.pub-tab-btn');
        const pubTabContents = document.querySelectorAll('.pub-tab-content');

        pubTabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                pubTabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const targetId = btn.getAttribute('data-target');

                pubTabContents.forEach(content => {
                    content.classList.remove('visible');
                    setTimeout(() => {
                        content.classList.remove('active');
                        if(content.id === targetId) {
                            content.classList.add('active');
                            setTimeout(() => {
                                content.classList.add('visible');
                                const fadeUps = content.querySelectorAll('.fade-up:not(.visible)');
                                fadeUps.forEach(el => observer.observe(el));
                            }, 50);
                        }
                    }, 300);
                });
            });
        });

        // === BENTO CARD HOVER GLOW LOGIC ===
        const bentoCards = document.querySelectorAll('.bento-card');
        bentoCards.forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        });

        // === FADE UP ANIMATION OBSERVER ===
        const fadeUpElements = document.querySelectorAll('.fade-up');
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Optional: stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        fadeUpElements.forEach(el => observer.observe(el));