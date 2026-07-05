[7/2/2026 8:43 PM] May Chan Myae: "use strict";

/*==================================================
    STUDENT PORTFOLIO JAVASCRIPT
    PART 1
==================================================*/

// ================================
// DOM Elements
// ================================
const header = document.querySelector("header");
const progressBar = document.querySelector(".progress-bar");
const loader = document.querySelector(".loader");
const navLinks = document.querySelectorAll("nav ul li a");
const themeToggle = document.getElementById("themeToggle");
const sections = document.querySelectorAll("section");

// ================================
// Loading Screen
// ================================
window.addEventListener("load", () => {

    if (!loader) return;

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.pointerEvents = "none";

        setTimeout(() => {
            loader.style.display = "none";
        }, 600);

    }, 1200);

});

// ================================
// Sticky Navbar
// ================================
function stickyHeader() {

    if (!header) return;

    if (window.scrollY > 80) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

}

window.addEventListener("scroll", stickyHeader);

// ================================
// Scroll Progress Bar
// ================================
function updateProgressBar() {

    if (!progressBar) return;

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const percentage =
        (scrollTop / scrollHeight) * 100;

    progressBar.style.width = percentage + "%";

}

window.addEventListener("scroll", updateProgressBar);

// ================================
// Smooth Scroll
// ================================
navLinks.forEach(link => {

    link.addEventListener("click", e => {

        const target = link.getAttribute("href");

        if (!target.startsWith("#")) return;

        e.preventDefault();

        document.querySelector(target).scrollIntoView({

            behavior: "smooth"

        });

    });

});

// ================================
// Active Navigation
// ================================
function activeMenu() {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (

            pageYOffset >= sectionTop &&
            pageYOffset < sectionTop + sectionHeight

        ) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (

            link.getAttribute("href") ===
            "#" + current

        ) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", activeMenu);

// ================================
// Theme Toggle
// ================================
const currentTheme =
    localStorage.getItem("theme");

if (currentTheme === "light") {

    document.body.classList.add("light-mode");

    if (themeToggle) {

        themeToggle.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    }

}

if (themeToggle) {

    themeToggle.addEventListener("click", e => {

        e.preventDefault();

        document.body.classList.toggle("light-mode");

        const isLight =
            document.body.classList.contains("light-mode");

        localStorage.setItem(
            "theme",
            isLight ? "light" : "dark"
        );

        themeToggle.innerHTML = isLight

        ? '<i class="fa-solid fa-sun"></i>'

        : '<i class="fa-solid fa-moon"></i>';

    });

}

// ================================
// Keyboard Accessibility
// ================================
document.addEventListener("keyup", e => {

    if (e.key === "Home") {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }

});
[7/2/2026 8:43 PM] May Chan Myae: // ================================
// Scroll Direction
// ================================
let lastScroll = 0;

window.addEventListener("scroll", () => {

    const currentScroll = window.pageYOffset;

    if (!header) return;

    if (currentScroll > lastScroll &&
        currentScroll > 150) {

        header.style.transform =
            "translateY(-100%)";

    }

    else {

        header.style.transform =
            "translateY(0)";

    }

    lastScroll = currentScroll;

});

// ================================
// Initialization
// ================================
window.addEventListener("DOMContentLoaded", () => {

    stickyHeader();

    updateProgressBar();

    activeMenu();

});
[7/2/2026 8:44 PM] May Chan Myae: /*==================================================
    STUDENT PORTFOLIO JAVASCRIPT
    PART 2
==================================================*/

// ======================================
// Reveal Animation (Intersection Observer)
// ======================================
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

        }

    });

}, {

    threshold: 0.15

});

revealElements.forEach(item => {

    revealObserver.observe(item);

});

// ======================================
// Skill Progress Animation
// ======================================
const progressBars =
document.querySelectorAll(".progress span");

const skillObserver =
new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const bar = entry.target;

            const width =
            window.getComputedStyle(bar).width;

            bar.style.width = "0";

            setTimeout(() => {

                bar.style.width = width;

            },200);

        }

    });

},{
    threshold:0.5
});

progressBars.forEach(bar=>{

    skillObserver.observe(bar);

});

// ======================================
// Counter Animation
// ======================================
const counters =
document.querySelectorAll(".counter");

const counterObserver =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter=entry.target;

const target=
+counter.getAttribute("data-target");

let count=0;

const speed=target/120;

const update=()=>{

count+=speed;

if(count<target){

counter.innerText=
Math.floor(count);

requestAnimationFrame(update);

}else{

counter.innerText=target;

}

};

update();

}

});

},{threshold:0.5});

counters.forEach(counter=>{

counterObserver.observe(counter);

});

// ======================================
// Typing Effect
// ======================================
const typingElement =
document.querySelector(".glow");

const words=[
"Frontend Developer",
"Web Designer",
"Software Engineering Student",
"JavaScript Developer"
];

let wordIndex=0;
let charIndex=0;
let deleting=false;

function typingEffect(){

if(!typingElement) return;

const currentWord=
words[wordIndex];

if(!deleting){

typingElement.textContent=
currentWord.substring(0,charIndex++);

if(charIndex>

currentWord.length){

deleting=true;

setTimeout(typingEffect,1500);

return;

}

}else{

typingElement.textContent=
currentWord.substring(0,charIndex--);

if(charIndex===0){

deleting=false;

wordIndex++;

if(wordIndex>=words.length){

wordIndex=0;

}

}

}

setTimeout(typingEffect,

deleting?60:120);

}

typingEffect();

// ======================================
// Parallax Background
// ======================================
const circles=
document.querySelectorAll(".circle");

window.addEventListener("scroll",()=>{

const value=
window.scrollY;

circles.forEach((circle,index)=>{

const speed=(index+1)*0.08;

circle.style.transform=

translateY(${value*speed}px);

});

});

// ======================================
// Floating Dots
// ======================================
const dots=
document.querySelectorAll(".dot");

window.addEventListener("mousemove",(e)=>{

const x=e.clientX/40;

const y=e.clientY/40;

dots.forEach((dot,index)=>{

dot.style.transform=

translate(${x*(index+1)}px,
${y*(index+1)}px);

});

});

// ======================================
// Hero Image Hover Effect
// ======================================
const profile=
document.querySelector(".profile");

if(profile){

profile.addEventListener("mousemove",(e)=>{

const rect=
profile.getBoundingClientRect();

const x=
e.clientX-rect.left;

const y=
e.clientY-rect.top;

const rotateY=

((x/rect.width)-0.5)*20;

const rotateX=

((y/rect.height)-0.5)*-20;

profile.style.transform=

perspective(800px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.05);

});
[7/2/2026 8:44 PM] May Chan Myae: profile.addEventListener("mouseleave",()=>{

profile.style.transform=

"perspective(800px) rotateX(0) rotateY(0) scale(1)";

});

}

// ======================================
// Random Glow Effect
// ======================================
setInterval(()=>{

document.querySelectorAll(".member-card,.project-card,.skill-card")
.forEach(card=>{

card.style.boxShadow=

0 0 ${20+Math.random()*25}px rgba(56,189,248,.35);

});

},2500);

// ======================================
// Scroll Fade
// ======================================
window.addEventListener("scroll",()=>{

document.querySelectorAll("section").forEach(section=>{

const top=

section.getBoundingClientRect().top;

section.style.opacity=

top<window.innerHeight-120?1:.25;

});

});
[7/2/2026 8:44 PM] May Chan Myae: /*==================================================
    STUDENT PORTFOLIO JAVASCRIPT
    PART 3
==================================================*/

// ======================================
// Contact Form Validation
// ======================================
const contactForm = document.querySelector("form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs = this.querySelectorAll("input, textarea");
        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {

                input.style.border = "2px solid red";
                valid = false;

            } else {

                input.style.border = "2px solid #38bdf8";

            }

        });

        if (!valid) {

            alert("Please fill in all required fields.");
            return;

        }

        alert("✅ Your message has been sent successfully!");

        this.reset();

    });

}

// ======================================
// Ripple Button Effect
// ======================================
const buttons = document.querySelectorAll(
".hero-btn,.hero-btn2,.member-btn,.project-btn"
);

buttons.forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        ripple.style.width = "20px";
        ripple.style.height = "20px";
        ripple.style.position = "absolute";
        ripple.style.borderRadius = "50%";
        ripple.style.background = "rgba(255,255,255,.6)";
        ripple.style.left = (e.clientX - rect.left - 10) + "px";
        ripple.style.top = (e.clientY - rect.top - 10) + "px";
        ripple.style.transform = "scale(0)";
        ripple.style.transition = ".6s";
        ripple.style.pointerEvents = "none";

        this.appendChild(ripple);

        requestAnimationFrame(() => {
            ripple.style.transform = "scale(15)";
            ripple.style.opacity = "0";
        });

        setTimeout(() => {
            ripple.remove();
        }, 600);

    });

});

// ======================================
// Back To Top Button
// ======================================
const topBtn = document.getElementById("topBtn");

if (topBtn) {

    topBtn.style.display = "none";

    window.addEventListener("scroll", () => {

        topBtn.style.display =
            window.scrollY > 400 ? "flex" : "none";

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}

// ======================================
// Lazy Image Animation
// ======================================
const images = document.querySelectorAll("img");

const imageObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "scale(1)";
            imageObserver.unobserve(entry.target);

        }

    });

});

images.forEach(img => {

    img.style.opacity = "0";
    img.style.transform = "scale(.95)";
    img.style.transition = ".8s";

    imageObserver.observe(img);

});

// ======================================
// Card Hover Sound (Optional)
// ======================================
document.querySelectorAll(
".member-card,.project-card,.skill-card"
).forEach(card => {

    card.addEventListener("mouseenter", () => {

        navigator.vibrate?.(15);

    });

});

// ======================================
// Current Year
// ======================================
const year = document.querySelector(".year");

if (year) {

    year.textContent = new Date().getFullYear();

}

// ======================================
// Performance Throttle
// ======================================
function throttle(callback, delay) {

    let wait = false;

    return function () {

        if (wait) return;

        callback.apply(this, arguments);

        wait = true;
[7/2/2026 8:44 PM] May Chan Myae: setTimeout(() => {

            wait = false;

        }, delay);

    };

}

window.addEventListener(

    "scroll",

    throttle(() => {

        // reserved for future scroll effects

    }, 100)

);

// ======================================
// Welcome Console Message
// ======================================
console.clear();

console.log("%cStudent Portfolio",
"color:#38bdf8;font-size:24px;font-weight:bold;");

console.log("%cDeveloped using HTML, CSS & JavaScript",
"color:white;font-size:14px;");

console.log("%cSoftware Engineering Project",
"color:#facc15;font-size:14px;");

// ======================================
// Initialization
// ======================================
document.addEventListener("DOMContentLoaded", () => {

    console.log("Portfolio Loaded Successfully.");

});