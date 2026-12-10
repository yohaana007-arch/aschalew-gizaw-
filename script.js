
"use strict";

/* =====================================
   ASCHALEW GIZAW - PORTFOLIO
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    const $$ = (selector, parent = document) =>
        [...parent.querySelectorAll(selector)];

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* =====================================
       LOADING SCREEN
    ===================================== */

    const loader = $("#loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader?.classList.add("hidden");
        }, reducedMotion ? 0 : 500);
    });

    setTimeout(() => {
        loader?.classList.add("hidden");
    }, 5000);


    /* =====================================
       THEME SWITCHING
    ===================================== */

    const themeToggle = $("#themeToggle");
    const html = document.documentElement;

    function applyTheme(theme) {

        html.setAttribute("data-theme", theme);

        const icon = $("i", themeToggle);

        if (icon) {
            icon.className =
                theme === "dark"
                    ? "fas fa-sun"
                    : "fas fa-moon";
        }

        const themeColor = $('meta[name="theme-color"]');

        if (themeColor) {
            themeColor.content =
                theme === "dark" ? "#07110D" : "#F5F9F3";
        }

        try {
            localStorage.setItem("ag-theme", theme);
        } catch (error) {
            console.warn("Theme preference could not be saved.");
        }
    }

    let savedTheme = "dark";

    try {
        savedTheme = localStorage.getItem("ag-theme") || "dark";
    } catch (error) {
        savedTheme = "dark";
    }

    applyTheme(savedTheme);

    themeToggle?.addEventListener("click", () => {

        const currentTheme = html.getAttribute("data-theme");

        applyTheme(
            currentTheme === "dark" ? "light" : "dark"
        );

    });


    /* =====================================
       MOBILE NAVIGATION
    ===================================== */

    const menuToggle = $("#menuToggle");
    const navLinks = $("#navLinks");
    const navItems = $$(".nav-link");

    function closeMenu() {

        navLinks?.classList.remove("open");
        menuToggle?.classList.remove("active");

        menuToggle?.setAttribute("aria-expanded", "false");
        menuToggle?.setAttribute("aria-label", "Open navigation menu");
    }

    menuToggle?.addEventListener("click", () => {

        const isOpen = navLinks?.classList.toggle("open");

        menuToggle.classList.toggle("active", Boolean(isOpen));

        menuToggle.setAttribute(
            "aria-expanded",
            String(Boolean(isOpen))
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    navItems.forEach(link => {

        link.addEventListener("click", () => {

            closeMenu();

            navItems.forEach(item =>
                item.classList.remove("active")
            );

            link.classList.add("active");

        });

    });

    document.addEventListener("click", event => {

        if (
            navLinks?.classList.contains("open") &&
            !navLinks.contains(event.target) &&
            !menuToggle?.contains(event.target)
        ) {
            closeMenu();
        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            closeMenu();
        }

    });


    /* =====================================
       TYPING ANIMATION
    ===================================== */

    const typingText = $("#typingText");

    const typingWords = [
        "Welcome to Aschalew Gizaw Personal Website.",
        "Full-Stack Developer.",
        "Future Software Engineer.",
        "Creative Web Developer.",
        "Technology Enthusiast."
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeAnimation() {

        if (!typingText) return;

        const currentWord = typingWords[wordIndex];

        if (!deleting) {

            typingText.textContent =
                currentWord.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentWord.length) {

                deleting = true;

                setTimeout(typeAnimation, 1600);
                return;
            }

        } else {

            typingText.textContent =
                currentWord.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                deleting = false;

                wordIndex =
                    (wordIndex + 1) % typingWords.length;

            }

        }

        setTimeout(
            typeAnimation,
            deleting ? 35 : 65
        );

    }

    if (!reducedMotion) {
        typeAnimation();
    } else if (typingText) {
        typingText.textContent = typingWords[1];
    }


    /* =====================================
       SCROLL EFFECTS
    ===================================== */

    const navbar = $("#navbar");
    const scrollProgress = $("#scrollProgress");
    const backToTop = $("#backToTop");

    let scrollTicking = false;

    function updateScroll() {

        const scrollTop =
            window.scrollY ||
            document.documentElement.scrollTop;

        const totalHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress =
            totalHeight > 0
                ? (scrollTop / totalHeight) * 100
                : 0;

        if (scrollProgress) {
            scrollProgress.style.width = `${progress}%`;
        }

        navbar?.classList.toggle(
            "scrolled",
            scrollTop > 50
        );

        backToTop?.classList.toggle(
            "visible",
            scrollTop > 500
        );

        scrollTicking = false;
    }

    window.addEventListener("scroll", () => {

        if (!scrollTicking) {

            requestAnimationFrame(updateScroll);
            scrollTicking = true;

        }

    }, { passive: true });

    updateScroll();

    backToTop?.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth"
        });

    });


    /* =====================================
       ACTIVE NAVIGATION
    ===================================== */

    const sections = $$("main section[id]");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const sectionId = entry.target.id;

                        navItems.forEach(link => {

                            link.classList.toggle(
                                "active",
                                link.getAttribute("href") === `#${sectionId}`
                            );

                        });

                    }

                });

            },
            {
                rootMargin: "-30% 0px -55% 0px"
            }
        );

        sections.forEach(section =>
            sectionObserver.observe(section)
        );

    }


    /* =====================================
       SCROLL REVEAL
    ===================================== */

    const revealElements = $$(
        ".section-heading, .about-text, .info-card, " +
        ".timeline-item, .project-card, .skill-card, " +
        ".profile-image, .profile-details, .social-section, " +
        ".contact-information, .contact-form"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if (!reducedMotion && "IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        revealObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element =>
            revealObserver.observe(element)
        );

    } else {

        revealElements.forEach(element =>
            element.classList.add("visible")
        );

    }


    /* =====================================
       PROJECT FILTERING
    ===================================== */

    const filterButtons = $$(".filter-btn");
    const projectCards = $$(".project-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const category = button.dataset.filter;

            filterButtons.forEach(item =>
                item.classList.remove("active")
            );

            button.classList.add("active");

            projectCards.forEach(card => {

                const matches =
                    category === "all" ||
                    card.dataset.category === category;

                card.classList.toggle("hidden", !matches);

                if (matches && !reducedMotion) {

                    card.animate(
                        [
                            {
                                opacity: 0,
                                transform: "translateY(15px)"
                            },
                            {
                                opacity: 1,
                                transform: "translateY(0)"
                            }
                        ],
                        {
                            duration: 400,
                            easing: "ease-out"
                        }
                    );

                }

            });

        });

    });


    /* =====================================
       LIQUID SKILL CARD SYSTEM
    ===================================== */

    const skillsContainer = $("#skillsContainer");
    const skillCards = $$(".skill-card");
    const resetCards = $("#resetCards");

    const cardStates = skillCards.map((card, index) => ({
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        delay: index * 30,
        element: card
    }));

    let interactionTimeout = null;
    let interactionActive = false;
    let resetVersion = 0;

    function moveCards(mode, sourceIndex = 0) {

        if (reducedMotion) return;

        clearTimeout(interactionTimeout);

        interactionActive = true;

        const version = ++resetVersion;

        cardStates.forEach((state, index) => {

            let x = 0;
            let y = 0;
            let rotation = 0;
            let scale = 1;

            if (mode === "hover" && index !== sourceIndex) {

                const direction =
                    index % 2 === 0 ? 1 : -1;

                x = direction * (12 + index * 2);
                y = index % 2 === 0 ? -13 : 13;

                rotation = direction * 3;

            }

            if (mode === "click") {

                const angle =
                    (index / skillCards.length) * Math.PI * 2;

                const distance = index === sourceIndex ? 0 : 20;

                x = Math.cos(angle) * distance;
                y = Math.sin(angle) * distance;

                rotation = index === sourceIndex ? 0 : 6;

                scale = index === sourceIndex ? 1.05 : 1;
            }

            state.x = x;
            state.y = y;
            state.rotation = rotation;
            state.scale = scale;

            state.element.style.transition =
                `transform .65s cubic-bezier(.2,.8,.2,1)`;

            state.element.style.transform =
                `translate(${x}px,${y}px) rotate(${rotation}deg) scale(${scale})`;

        });

        interactionTimeout = setTimeout(() => {

            if (version !== resetVersion) return;

            resetSkillCards();

        }, mode === "hover" ? 650 : 1000);

    }

    function resetSkillCards() {

        resetVersion++;

        clearTimeout(interactionTimeout);

        interactionActive = false;

        cardStates.forEach(state => {

            state.x = 0;
            state.y = 0;
            state.rotation = 0;
            state.scale = 1;

            state.element.style.transition =
                "transform .7s cubic-bezier(.2,.8,.2,1)";

            state.element.style.transform =
                "translate(0,0) rotate(0deg) scale(1)";

        });

    }

    skillCards.forEach((card, index) => {

        card.addEventListener("mouseenter", () => {

            if (
                window.matchMedia("(hover: hover)").matches &&
                !interactionActive
            ) {
                moveCards("hover", index);
            }

        });

        card.addEventListener("mouseleave", () => {

            if (
                window.matchMedia("(hover: hover)").matches
            ) {
                resetSkillCards();
            }

        });

        card.addEventListener("click", () => {

            moveCards("click", index);

        });

        card.addEventListener("touchstart", () => {

            if (!reducedMotion) {
                moveCards("hover", index);
            }

        }, { passive: true });

    });

    resetCards?.addEventListener("click", () => {

        resetSkillCards();

        if (resetCards.animate && !reducedMotion) {

            resetCards.animate(
                [
                    { transform: "scale(1)" },
                    { transform: "scale(.95)" },
                    { transform: "scale(1)" }
                ],
                { duration: 300 }
            );

        }

    });


    /* =====================================
       COPYRIGHT MODAL
    ===================================== */

    const copyrightButton = $("#copyrightButton");
    const copyrightModal = $("#copyrightModal");
    const modalClose = $("#modalClose");
    const closeCopyright = $("#closeCopyright");

    function openCopyright() {

        if (!copyrightModal) return;

        copyrightModal.classList.add("active");

        copyrightModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        modalClose?.focus();

    }

    function closeCopyrightModal() {

        copyrightModal?.classList.remove("active");

        copyrightModal?.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        copyrightButton?.focus();

    }

    copyrightButton?.addEventListener(
        "click",
        openCopyright
    );

    modalClose?.addEventListener(
        "click",
        closeCopyrightModal
    );

    closeCopyright?.addEventListener(
        "click",
        closeCopyrightModal
    );

    copyrightModal?.addEventListener("click", event => {

        if (event.target === copyrightModal) {
            closeCopyrightModal();
        }

    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            copyrightModal?.classList.contains("active")
        ) {
            closeCopyrightModal();
        }

    });


    /* =====================================
       PARTICLE BACKGROUND
    ===================================== */

    const canvas = $("#particles");
    const ctx = canvas?.getContext("2d");

    if (canvas && ctx && !reducedMotion) {

        let particles = [];
        let width = 0;
        let height = 0;
        let animationId = null;

        const particleCount = () =>
            Math.min(
                45,
                Math.floor(window.innerWidth / 25)
            );

        function resizeCanvas() {

            const dpr = Math.min(
                window.devicePixelRatio || 1,
                1.5
            );

            width = window.innerWidth;
            height = window.innerHeight;

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            particles = Array.from(
                { length: particleCount() },
                () => ({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    radius: Math.random() * 2 + .5,
                    speedX: (Math.random() - .5) * .3,
                    speedY: (Math.random() - .5) * .3,
                    alpha: Math.random() * .5 + .1
                })
            );

        }

        function drawParticles() {

            ctx.clearRect(0, 0, width, height);

            const isLight =
                html.getAttribute("data-theme") === "light";

            particles.forEach(particle => {

                particle.x += particle.speedX;
                particle.y += particle.speedY;

                if (particle.x < 0 || particle.x > width) {
                    particle.speedX *= -1;
                }

                if (particle.y < 0 || particle.y > height) {
                    particle.speedY *= -1;
                }

                ctx.beginPath();

                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.radius,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = isLight
                    ? `rgba(22,163,74,${particle.alpha * .5})`
                    : `rgba(198,255,0,${particle.alpha})`;

                ctx.fill();

            });

            animationId = requestAnimationFrame(drawParticles);

        }

        resizeCanvas();
        drawParticles();

        window.addEventListener("resize", resizeCanvas);

        document.addEventListener("visibilitychange", () => {

            if (document.hidden) {

                cancelAnimationFrame(animationId);

            } else {

                cancelAnimationFrame(animationId);
                drawParticles();

            }

        });

    }


    /* =====================================
       CONTACT FORM
    ===================================== */

    const contactForm = $("#contactForm");
    const submitBtn = $("#submitBtn");
    const notification = $("#formNotification");

    function showNotification(message, type) {

        if (!notification) return;

        notification.textContent = message;

        notification.className =
            `form-notification ${type}`;

    }

    contactForm?.addEventListener("submit", async event => {

        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const formData = new FormData(contactForm);

        const data = {
            name: String(formData.get("name") || "").trim(),
            email: String(formData.get("email") || "").trim(),
            subject: String(formData.get("subject") || "").trim(),
            message: String(formData.get("message") || "").trim(),
            website: String(formData.get("website") || "").trim()
        };

        if (data.website) {

            showNotification(
                "Unable to process this submission.",
                "error"
            );

            return;
        }

        if (
            data.name.length < 2 ||
            data.email.length < 5 ||
            data.subject.length < 2 ||
            data.message.length < 10
        ) {

            showNotification(
                "Please enter valid information in all fields.",
                "error"
            );

            return;
        }

        submitBtn.disabled = true;

        submitBtn.innerHTML =
            '<i class="fas fa-spinner fa-spin"></i> Sending...';

        showNotification(
            "Sending your message...",
            ""
        );

        try {

            const response = await fetch("/api/contact", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(data)

            });

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {

                throw new Error(
                    result.error ||
                    "Message could not be sent. Please try again."
                );

            }

            if (!result.success) {

                throw new Error(
                    result.error ||
                    "The server did not confirm message delivery."
                );

            }

            contactForm.reset();

            showNotification(
                "Your message was successfully submitted. Thank you!",
                "success"
            );

        } catch (error) {

            console.error("Contact form error:", error);

            showNotification(
                error.message ||
                "Unable to send your message. Please try again later.",
                "error"
            );

        } finally {

            submitBtn.disabled = false;

            submitBtn.innerHTML =
                'Send Message <i class="fas fa-paper-plane"></i>';

        }

    });


    /* =====================================
       EXTERNAL PLACEHOLDER LINKS
    ===================================== */

    $$(".coming-soon").forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

        });

    });


    /* =====================================
       CUSTOM CURSOR - DESKTOP
    ===================================== */

    if (
        window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        !reducedMotion
    ) {

        const cursor = document.createElement("div");

        cursor.className = "custom-cursor";

        Object.assign(cursor.style, {
            position: "fixed",
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: "#C6FF00",
            pointerEvents: "none",
            zIndex: "99999",
            left: "0",
            top: "0",
            opacity: "0",
            boxShadow: "0 0 15px #C6FF00",
            transition: "transform .15s, opacity .2s"
        });

        document.body.appendChild(cursor);

        let cursorX = 0;
        let cursorY = 0;
        let targetX = 0;
        let targetY = 0;

        window.addEventListener("mousemove", event => {

            targetX = event.clientX;
            targetY = event.clientY;

            cursor.style.opacity = "1";

        });

        function animateCursor() {

            cursorX += (targetX - cursorX) * .2;
            cursorY += (targetY - cursorY) * .2;

            cursor.style.transform =
                `translate(${cursorX}px,${cursorY}px) translate(-50%,-50%)`;

            requestAnimationFrame(animateCursor);

        }

        animateCursor();

        document.addEventListener("mouseleave", () => {
            cursor.style.opacity = "0";
        });

        document.addEventListener("mouseenter", () => {
            cursor.style.opacity = "1";
        });

        $$("a, button, .skill-card").forEach(element => {

            element.addEventListener("mouseenter", () => {
                cursor.style.transform += " scale(2.5)";
            });

            element.addEventListener("mouseleave", () => {
                cursor.style.transform =
                    `translate(${cursorX}px,${cursorY}px) translate(-50%,-50%)`;
            });

        });

    }


    /* =====================================
       FINAL INITIALIZATION
    ===================================== */

    resetSkillCards();

    console.log(
        "%c ASCHALEW GIZAW ",
        "background:#C6FF00;color:#07110D;font-size:18px;font-weight:bold;padding:10px;"
    );

    console.log(
        "%c Dream. Learn. Build. Innovate. Repeat. ",
        "color:#16A34A;font-size:13px;font-weight:bold;"
    );

});
