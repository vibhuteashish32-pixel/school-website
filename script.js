
// =====================================
// ST. XAVIER'S SCHOOL WEBSITE
// JAVASCRIPT FUNCTIONALITY
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. HERO IMAGE SLIDER

    const slides = [
        ...document.querySelectorAll(".hero-slide")
    ];

    const dots = [
        ...document.querySelectorAll(".dot")
    ];

    const previous = document.querySelector(".slider-arrow.prev");
    const next = document.querySelector(".slider-arrow.next");

    let currentSlide = 0;
    let sliderTimer;

    function showSlide(index) {

        currentSlide =
            (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {

            slide.classList.toggle(
                "active",
                i === currentSlide
            );

        });

        dots.forEach((dot, i) => {

            dot.classList.toggle(
                "active",
                i === currentSlide
            );

            dot.setAttribute(
                "aria-pressed",
                String(i === currentSlide)
            );

        });

    }


    // AUTOMATIC SLIDER

    function restartSlider() {

        window.clearInterval(sliderTimer);

        sliderTimer = window.setInterval(() => {

            showSlide(currentSlide + 1);

        }, 5500);

    }


    // PREVIOUS BUTTON

    previous.addEventListener("click", () => {

        showSlide(currentSlide - 1);

        restartSlider();

    });


    // NEXT BUTTON

    next.addEventListener("click", () => {

        showSlide(currentSlide + 1);

        restartSlider();

    });


    // DOT BUTTONS

    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            showSlide(index);

            restartSlider();

        });

    });


    restartSlider();


    // 2. MOBILE NAVIGATION MENU

    const menuButton =
        document.querySelector(".menu-toggle");

    const navLinks =
        document.querySelector(".nav-links");


    menuButton.addEventListener("click", () => {

        const isOpen =
            navLinks.classList.toggle("open");

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation"
                : "Open navigation"
        );

        menuButton.textContent =
            isOpen ? "×" : "☰";

    });


    // CLOSE MENU AFTER CLICKING LINK

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.setAttribute(
                "aria-label",
                "Open navigation"
            );

            menuButton.textContent = "☰";

        });

    });


    // 3. ACTIVE NAVIGATION ON SCROLL

    const sections = [
        ...document.querySelectorAll("main section[id]")
    ];

    const navAnchors = [
        ...document.querySelectorAll(".nav-links a")
    ];

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navAnchors.forEach(anchor => {

                        anchor.classList.toggle(
                            "active",
                            anchor.getAttribute("href") ===
                            `#${entry.target.id}`
                        );

                    });

                }

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );


    sections.forEach(section => {

        observer.observe(section);

    });


    // 4. AUTOMATIC FOOTER YEAR

    document.getElementById("year").textContent =
        new Date().getFullYear();

});
