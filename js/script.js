document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});



const form = document.getElementById("registerForm");
const success = document.getElementById("successMessage");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const data = {

        firstName: document.getElementById("firstName").value,

        lastName: document.getElementById("lastName").value,

        email: document.getElementById("email").value,

        phone: document.getElementById("phone").value,

        age: document.getElementById("age").value,

        course: document.getElementById("course").value,

        message: document.getElementById("message").value

    };

    console.clear();

    console.log("========== Registration ==========");

    console.log("First Name :", data.firstName);

    console.log("Last Name :", data.lastName);

    console.log("Email :", data.email);

    console.log("Phone :", data.phone);

    console.log("Age :", data.age);

    console.log("Course :", data.course);

    console.log("Message :", data.message);

    console.log("==================================");

    success.classList.remove("d-none");

    form.reset();

    setTimeout(() => {

        success.classList.add("d-none");

    }, 4000);

});



const revealElements = document.querySelectorAll(
    ".feature-card,.timeline-item,.course-card,.form-card,.accordion-item"
);

function reveal() {

    revealElements.forEach(item => {

        const windowHeight = window.innerHeight;

        const elementTop = item.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            item.classList.add("active");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();


const sections = document.querySelectorAll("section,header");

const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});



const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.padding = "10px 0";
        navbar.style.background = "rgba(15,23,42,.97)";
        navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.25)";

    } else {

        navbar.style.padding = "15px 0";
        navbar.style.background = "rgba(15,23,42,.92)";
        navbar.style.boxShadow = "none";

    }

});



const counters = document.querySelectorAll(".glass-card h2");

counters.forEach(counter => {

    const target = parseInt(counter.innerText);

    let count = 0;

    const speed = target / 80;

    const update = () => {

        count += speed;

        if (count < target) {

            counter.innerText = Math.ceil(count) + "+";

            requestAnimationFrame(update);

        } else {

            if (target === 95) {

                counter.innerText = "95%";

            } else {

                counter.innerText = target + "+";

            }

        }

    };

    update();

});


window.addEventListener("load", () => {

    console.log("===================================");

    console.log("Cyber Academy Website Loaded");

    console.log("HTML ✔");

    console.log("CSS ✔");

    console.log("Bootstrap ✔");

    console.log("JavaScript ✔");

    console.log("===================================");

});