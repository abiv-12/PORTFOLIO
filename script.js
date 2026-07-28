/*==========================================
        VLSI Portfolio JavaScript
==========================================*/

/*==========================
        Typing Effect
===========================*/

const typing = document.getElementById("typing");

const words = [
    "VLSI Engineer",
    "RTL Designer",
    "Design Verification Engineer",
    "Verilog Developer",
    "SystemVerilog Learner"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const current = words[wordIndex];

    if (!deleting) {

        typing.textContent = current.substring(0, charIndex++);
    }
    else {

        typing.textContent = current.substring(0, charIndex--);
    }

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === current.length + 1) {

        deleting = true;
        speed = 1500;

    }

    if (deleting && charIndex === 0) {

        deleting = false;
        wordIndex++;

        if (wordIndex >= words.length)
            wordIndex = 0;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


/*==========================
        Mobile Menu
===========================*/

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

menuBtn.onclick = () => {

    nav.classList.toggle("active");

    if (nav.classList.contains("active")) {

        menuBtn.innerHTML = '<i class="fas fa-times"></i>';

    } else {

        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

    }

};


/*==========================
        Close Menu
===========================*/

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

    });

});


/*==========================
        Sticky Header
===========================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(8,8,20,.90)";
        header.style.boxShadow = "0 0 20px rgba(0,245,255,.15)";

    }

    else {

        header.style.background = "rgba(0,0,0,.35)";
        header.style.boxShadow = "none";

    }

});


/*==========================
        Scroll Reveal
===========================*/

const hiddenElements = document.querySelectorAll(
    "section,.skill-card,.project-card,.timeline-box,.internship-card,.certificate-card,.contact-card"
);

hiddenElements.forEach(el => {

    el.classList.add("hidden");

});

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.15

});

hiddenElements.forEach(el => observer.observe(el));


/*==========================
        Animated Skill Bars
===========================*/

const bars = document.querySelectorAll(".progress span");

const barObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const bar = entry.target;

            const width = bar.style.getPropertyValue("--width");

            bar.style.width = width;

        }

    });

}, {

    threshold: 0.5

});

bars.forEach(bar => {

    barObserver.observe(bar);

});


/*==========================
        Active Navbar
===========================*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (pageYOffset >= top) {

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


/*==========================
        Scroll To Top
===========================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};


/*==========================
        Smooth Scroll
===========================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});


/*==========================
        Floating Chip Tilt
===========================*/

const chip = document.querySelector(".floating-chip");

if(chip){

document.addEventListener("mousemove",(e)=>{

    let x = (window.innerWidth/2 - e.pageX)/35;

    let y = (window.innerHeight/2 - e.pageY)/35;

    chip.style.transform =
    `rotateY(${x}deg) rotateX(${-y}deg)`;

});

}


/*==========================
        Mouse Glow
===========================*/

const glow = document.createElement("div");

glow.style.position="fixed";
glow.style.width="18px";
glow.style.height="18px";
glow.style.borderRadius="50%";
glow.style.pointerEvents="none";
glow.style.background="#00F5FF";
glow.style.boxShadow="0 0 25px #00F5FF";
glow.style.zIndex="99999";
glow.style.transition="transform .08s linear";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

    glow.style.left=e.clientX-9+"px";

    glow.style.top=e.clientY-9+"px";

});


/*==========================
        Console Message
===========================*/

console.log(
"%cDesigned by Abinaya S 💜",
"color:#00F5FF;font-size:18px;font-weight:bold;"
);