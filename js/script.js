document.addEventListener("DOMContentLoaded", () => {
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const navLinks = document.getElementById("navLinks");
    const menuItems = navLinks ? navLinks.querySelectorAll("a") : [];
    const sections = document.querySelectorAll("section[id]");
    const contactForm = document.querySelector(".contact-form");

    const setMenuState = (isOpen) => {
        if (!hamburgerBtn || !navLinks) return;
        hamburgerBtn.classList.toggle("is-open", isOpen);
        navLinks.classList.toggle("is-open", isOpen);
        hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    };

    if (hamburgerBtn && navLinks) {
        // হ্যামবার্গার বাটনে ক্লিক করলে মেনু খোলা/বন্ধ করা
        hamburgerBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const isCurrentlyOpen = navLinks.classList.contains("is-open");
            setMenuState(!isCurrentlyOpen);
        });

        // মেনুর কোনো লিংকে ক্লিক করলে স্মুথ স্ক্রল ও মেনু বন্ধ করা
        menuItems.forEach((link) => {
            link.addEventListener("click", (e) => {
                const targetId = link.getAttribute("href");
                if (targetId && targetId.startsWith("#")) {
                    const targetSection = document.querySelector(targetId);
                    if (targetSection) {
                        e.preventDefault();
                        targetSection.scrollIntoView({ behavior: "smooth" });
                    }
                }
                setMenuState(false);
            });
        });

        // মেনুর বাইরে ক্লিক করলে বন্ধ করা
        document.addEventListener("click", (e) => {
            if (!navLinks.contains(e.target) && !hamburgerBtn.contains(e.target)) {
                setMenuState(false);
            }
        });

        // Escape কী চাপলে মেনু বন্ধ করা
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                setMenuState(false);
            }
        });

        // ডেস্কটপ সাইজে রিসাইজ করলে মোবাইল মেনু রিসেট করা
        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                setMenuState(false);
            }
        });
    }

    // স্ক্রল স্পাই (Scroll Spy)
    const highlightNavOnScroll = () => {
        const scrollPosition = window.scrollY + 140;

        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");

            if (scrollPosition >= top && scrollPosition < top + height) {
                menuItems.forEach((link) => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${id}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    };

    window.addEventListener("scroll", highlightNavOnScroll);
    highlightNavOnScroll();

    // স্ক্রল রিভিল অ্যানিমেশন
    const revealTargets = document.querySelectorAll(".project-card, .video-card, .skill-badge, .contact-form");
    revealTargets.forEach((el) => el.classList.add("reveal-item"));

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));

    // কন্টাক্ট ফর্ম হ্যান্ডলিং
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector("button[type='submit']");
            if (!submitBtn) return;

            const originalText = submitBtn.textContent;
            submitBtn.textContent = "Message Sent ✓";
            submitBtn.disabled = true;
            contactForm.reset();

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 3000);
        });
    }
});
