
// Navbar background effect on scroll

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// Close mobile navbar after clicking a link

const navLinks = document.querySelectorAll(".navbar .nav-link");
const navbarMenu = document.querySelector("#navbarMenu");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        if (navbarMenu.classList.contains("show")) {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
            bsCollapse.hide();
        }
    });
});


// EmailJS Configuration
emailjs.init({
    publicKey: "gx4FtPZ_QJvUChdWU"
});

// Contact Form Submission
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const formStatus = document.getElementById("formStatus");

        const templateParams = {
            from_name: document.getElementById("contactName").value,
            from_email: document.getElementById("contactEmail").value,
            subject: document.getElementById("contactSubject").value,
            message: document.getElementById("contactMessage").value
        };

        formStatus.textContent = "Sending message...";

        emailjs.send(
            "service_bcuu8yt",
            "template_pjwwlz8",
            templateParams
        )
        .then(function () {
            formStatus.textContent = "Message sent successfully!";
            contactForm.reset();
        })
        .catch(function (error) {
            console.error("EmailJS Error:", error);
           console.error("Error Status:", error.status);
           console.error("Error Text:", error.text);

        formStatus.textContent =
            "Error " + error.status + ": " + error.text;
        });
    });
}

// ================================
// SCROLL REVEAL ANIMATIONS
// ================================

const revealElements = document.querySelectorAll(
    ".about-section, .skills-section, .projects-section, .experience-section, .contact-section"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});


// PROJECT CARD REVEAL ANIMATIONS

const projectCards = document.querySelectorAll(".project-card");

if ("IntersectionObserver" in window) {
    const projectObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1
        }
    );

    projectCards.forEach((card, index) => {
        card.classList.add("reveal-card");
        card.style.transitionDelay = `${index * 0.15}s`;
        projectObserver.observe(card);
    });
} else {
    projectCards.forEach((card) => {
        card.classList.add("active");
    });
}
