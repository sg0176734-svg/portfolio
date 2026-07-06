console.log("Portfolio Loaded Successfully");

const words = [
    "Frontend Developer",
    "Web Developer",
    "HTML CSS Expert",
    "JavaScript Learner"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing");

if (typing) {
    function typeEffect() {
        const currentWord = words[wordIndex];

        if (!isDeleting) {
            typing.textContent = currentWord.substring(0, charIndex);
            charIndex++;

            if (charIndex > currentWord.length) {
                isDeleting = true;
                setTimeout(typeEffect, 1500);
                return;
            }
        } else {
            typing.textContent = currentWord.substring(0, charIndex);
            charIndex--;

            if (charIndex < 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                charIndex = 0;
            }
        }

        setTimeout(typeEffect, isDeleting ? 60 : 120);
    }

    typeEffect();
}

const hiddenElements = document.querySelectorAll("section");

if (hiddenElements.length) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    });

    hiddenElements.forEach((el) => {
        el.classList.add("hidden");
        observer.observe(el);
    });
}

const topBtn = document.getElementById("topBtn");

if (topBtn) {
    const toggleTopBtn = () => {
        topBtn.style.display = window.scrollY > 300 ? "block" : "none";
    };

    toggleTopBtn();
    window.addEventListener("scroll", toggleTopBtn);

    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

if (sections.length && navLinks.length) {
    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }
        });
    });
}

const progressBars = document.querySelectorAll(".progress .progress-bar");

if (progressBars.length) {
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                bar.style.width = bar.dataset.width;
            }
        });
    });

    progressBars.forEach((bar) => {
        progressObserver.observe(bar);
    });
}

// ===========================
// SCROLL PROGRESS BAR
// ===========================

const progressBar = document.getElementById("progress-bar");

if (progressBar) {
    window.addEventListener("scroll", () => {
        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const progress = (scrollTop / scrollHeight) * 100;

        progressBar.style.width = progress + "%";
    });
}

// ===========================
// DARK MODE
// ===========================

const themeBtn = document.getElementById("theme-toggle");

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const icon = themeBtn.querySelector("i");

        if (icon) {
            if (document.body.classList.contains("dark-mode")) {
                icon.classList.remove("fa-moon");
                icon.classList.add("fa-sun");
                localStorage.setItem("theme", "dark");
            } else {
                icon.classList.remove("fa-sun");
                icon.classList.add("fa-moon");
                localStorage.setItem("theme", "light");
            }
        }
    });

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");

        const icon = themeBtn.querySelector("i");
        if (icon) {
            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");
        }
    }
}
// ===========================
// COUNTER ANIMATION
// ===========================

const counters = document.querySelectorAll(".counter");

if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.dataset.target;
                let count = 0;

                const updateCounter = () => {
                    const increment = target / 60;

                    if (count < target) {
                        count += increment;
                        counter.innerText = Math.ceil(count);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target + "+";
                    }
                };

                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    });

    counters.forEach((counter) => {
        counterObserver.observe(counter);
    });
}
// ===========================
// ULTRA PREMIUM LOADER
// ===========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");
    const fill = document.getElementById("loader-fill");
    const text = document.getElementById("loading-text");

    let progress = 0;

    const interval = setInterval(() => {

        progress++;

        fill.style.width = progress + "%";
        text.textContent = progress + "%";

        if (progress >= 100) {

            clearInterval(interval);

            setTimeout(() => {

                loader.classList.add("loader-hide");

                setTimeout(() => {
                    loader.style.display = "none";
                }, 800);

            }, 400);

        }

    }, 20);

});
// ===========================
// CUSTOM CURSOR
// ===========================

document.addEventListener("DOMContentLoaded", () => {
    const cursor = document.querySelector(".cursor");
    const particles = document.getElementById("particles");
    const parallaxLayers = document.querySelectorAll('.parallax-layer');

    if (particles) {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement("span");
            particle.className = "particle";
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            particle.style.animationDelay = `${Math.random() * 10}s`;
            particle.style.animationDuration = `${8 + Math.random() * 8}s`;
            particles.appendChild(particle);
        }
    }

    if (!cursor) return;

    const moveCursor = (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousedown", () => {
        cursor.classList.add("clicking");
    });
    window.addEventListener("mouseup", () => {
        cursor.classList.remove("clicking");
    });

    const hoverElements = document.querySelectorAll("a,button,.card,.btn,.nav-link,input,textarea,select");

    hoverElements.forEach((item) => {
        item.addEventListener("mouseenter", () => {
            cursor.classList.add("active");
        });

        item.addEventListener("mouseleave", () => {
            cursor.classList.remove("active");
        });
    });

    window.addEventListener('scroll', () => {
        const offset = window.scrollY * 0.08;
        parallaxLayers.forEach((layer, index) => {
            layer.style.transform = `translate3d(0, ${offset * (index + 1) / 3}px, 0)`;
        });
    });
});

// ===========================
// EMAIL JS
// ===========================

if (window.emailjs) {
    emailjs.init({
        publicKey: "9df7VGoFwegzifmsT",
    });

    const contactForm = document.getElementById("contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            emailjs.sendForm(
                "service_bq4aj18",
                "template_6ggsgqu",
                this
            )
            .then(() => {
                alert("✅ Message Sent Successfully!");
                contactForm.reset();
            })
            .catch((error) => {
                console.log(error);
                alert("❌ Failed to Send Message.");
            });
        });
    }
}
// ===========================
// PREMIUM PARTICLE BACKGROUND
// ===========================

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {

    constructor() {

        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.size = Math.random() * 3 + 1;

        this.speedX = (Math.random() - 0.5) * 1;
        this.speedY = (Math.random() - 0.5) * 1;

    }

    update() {

        this.x += this.speedX;
        this.y += this.speedY;

        if(this.x > canvas.width) this.x = 0;
        if(this.x < 0) this.x = canvas.width;

        if(this.y > canvas.height) this.y = 0;
        if(this.y < 0) this.y = canvas.height;

    }

    draw() {

        ctx.beginPath();

        ctx.arc(this.x,this.y,this.size,0,Math.PI*2);

        ctx.fillStyle="rgba(13,110,253,.8)";

        ctx.fill();

    }

}

function initParticles(){

    particles=[];

    for(let i=0;i<90;i++){

        particles.push(new Particle());

    }

}

function connectParticles(){

    for(let a=0;a<particles.length;a++){

        for(let b=a;b<particles.length;b++){

            let dx=particles[a].x-particles[b].x;
            let dy=particles[a].y-particles[b].y;

            let distance=Math.sqrt(dx*dx+dy*dy);

            if(distance<120){

                ctx.strokeStyle=`rgba(13,110,253,${1-distance/120})`;

                ctx.lineWidth=1;

                ctx.beginPath();

                ctx.moveTo(particles[a].x,particles[a].y);

                ctx.lineTo(particles[b].x,particles[b].y);

                ctx.stroke();

            }

        }

    }

}

function animateParticles(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach((particle)=>{

        particle.update();

        particle.draw();

    });

    connectParticles();

    requestAnimationFrame(animateParticles);

}

initParticles();

animateParticles();

window.addEventListener("resize",()=>{

    canvas.width=window.innerWidth;

    canvas.height=window.innerHeight;

    initParticles();

});
// ===========================
// 3D TILT CARDS
// ===========================

const cards = document.querySelectorAll(".project-card");

cards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = (x / rect.width - 0.5) * 20;
        const rotateX = (0.5 - y / rect.height) * 20;

        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             scale(1.04)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

    });

});
// ===========================
// MAGNETIC BUTTONS
// ===========================

const buttons = document.querySelectorAll(".btn");

buttons.forEach((btn) => {

    btn.addEventListener("mousemove", (e) => {

        const rect = btn.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "translate(0,0)";

    });

});
// ===========================
// SPOTLIGHT EFFECT
// ===========================

const spotlightCards = document.querySelectorAll(".project-card");

spotlightCards.forEach(card => {

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty("--x",x+"px");
        card.style.setProperty("--y",y+"px");

    });

});
// ===========================
// CURSOR TRAIL
// ===========================

const trail = document.querySelector(".cursor-trail");

document.addEventListener("mousemove",(e)=>{

trail.style.left=e.clientX+"px";

trail.style.top=e.clientY+"px";

});
// ===========================
// GSAP ANIMATIONS
// ===========================
gsap.registerPlugin(ScrollTrigger);
// Navbar
gsap.from(".navbar",{
    y:-80,
    opacity:0,
    duration:1,
    ease:"power3.out"
});

// Hero Left
gsap.from(".hero h5",{
    x:-100,
    opacity:0,
    duration:1,
    delay:.3
});

gsap.from(".hero h1",{
    x:-100,
    opacity:0,
    duration:1,
    delay:.5
});

gsap.from(".hero h3",{
    x:-100,
    opacity:0,
    duration:1,
    delay:.7
});

gsap.from(".hero p",{
    x:-100,
    opacity:0,
    duration:1,
    delay:.9
});

gsap.from(".hero .btn",{
    y:40,
    opacity:0,
    duration:1,
    stagger:.2,
    delay:1.1
});

// Hero Image
gsap.from(".hero-image",{
    scale:.5,
    opacity:0,
    duration:1.5,
    delay:.6,
    ease:"back.out(1.7)"
});

// About Image
gsap.from("#about img",{
    scrollTrigger:"#about",
    x:-100,
    opacity:0,
    duration:1.2
});

// About Text
gsap.from("#about .col-lg-7",{
    scrollTrigger:"#about",
    x:100,
    opacity:0,
    duration:1.2
});

// Project Cards
gsap.from(".project-card",{
    scrollTrigger:"#projects",
    y:80,
    opacity:0,
    duration:1,
    stagger:.2
});

// Services
gsap.from("#services .card",{
    scrollTrigger:"#services",
    scale:.8,
    opacity:0,
    duration:1,
    stagger:.2
});
// ===========================
// GLASS NAVBAR
// ===========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY>50){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");

    }

});
