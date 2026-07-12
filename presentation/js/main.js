/*=====================================
        SMOOTH SCROLL
=====================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/*=====================================
      NAVBAR SCROLL EFFECT
=====================================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(8,15,35,.85)";

        navbar.style.backdropFilter = "blur(20px)";

        navbar.style.boxShadow = "0 10px 35px rgba(0,0,0,.3)";

    }

    else {

        navbar.style.background = "rgba(255,255,255,.05)";

        navbar.style.boxShadow = "none";

    }

});


/*=====================================
      REVEAL ON SCROLL
=====================================*/

const revealElements = document.querySelectorAll(

    ".card, .glass-card, .dashboard-card, .section-title"

);

function reveal() {

    revealElements.forEach((element) => {

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            element.style.opacity = "1";

            element.style.transform = "translateY(0)";

        }

    });

}

reveal();

window.addEventListener("scroll", reveal);


/*=====================================
      INITIAL HIDDEN STATE
=====================================*/

revealElements.forEach((element) => {

    element.style.opacity = "0";

    element.style.transform = "translateY(60px)";

    element.style.transition = "all .8s ease";

});


/*=====================================
      COUNTER ANIMATION
=====================================*/

const counters = document.querySelectorAll(".hero-stats h2");

const speed = 40;

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.innerText.replace(/\D/g, "");

        const count = +counter.getAttribute("data-count") || 0;

        const increment = Math.ceil(target / speed);

        if (count < target) {

            const value = count + increment;

            counter.setAttribute("data-count", value);

            if (counter.innerText.includes("%"))

                counter.innerText = value + "%";

            else if (counter.innerText.includes("+"))

                counter.innerText = value + "+";

            else

                counter.innerText = value;

            setTimeout(updateCounter, 35);

        }

        else {

            if (counter.innerText.includes("%"))

                counter.innerText = target + "%";

            else if (counter.innerText.includes("+"))

                counter.innerText = target + "+";

            else

                counter.innerText = target;

        }

    };

    updateCounter();

});


/*=====================================
        HERO BUTTON RIPPLE
=====================================*/

document.querySelectorAll(".primary-btn,.secondary-btn")

.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-5px) scale(1.02)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0)";

    });

});


/*=====================================
      FLOATING EFFECT
=====================================*/

const dashboard = document.querySelector(".dashboard-card");

let angle = 0;

setInterval(() => {

    angle += 0.02;

    dashboard.style.transform =

        `translateY(${Math.sin(angle) * 10}px)`;

}, 30);


/*=====================================
      ACTIVE NAVIGATION
=====================================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {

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


/*=====================================
      PARALLAX GLOW BLOBS
=====================================*/

const blobs = document.querySelectorAll(".blob");

document.addEventListener("mousemove", e => {

    blobs.forEach((blob, index) => {

        const speed = (index + 1) * 0.015;

        blob.style.transform =

            `translate(${e.clientX * speed}px, ${e.clientY * speed}px)`;

    });

});


/*=====================================
        SCROLL TO TOP
=====================================*/

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "top-btn";

document.body.appendChild(topBtn);

topBtn.style.cssText = `
position:fixed;
right:30px;
bottom:30px;
width:55px;
height:55px;
border:none;
border-radius:50%;
background:#6C4DFF;
color:white;
font-size:24px;
cursor:pointer;
display:none;
z-index:1000;
box-shadow:0 10px 25px rgba(108,77,255,.4);
transition:.3s;
`;

window.addEventListener("scroll", () => {

    if (window.scrollY > 400)

        topBtn.style.display = "block";

    else

        topBtn.style.display = "none";

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/*=====================================
      PAGE LOADED
=====================================*/

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});