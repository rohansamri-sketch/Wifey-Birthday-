// ============================
// ELEMENTS
// ============================

const openBtn = document.getElementById("openBtn");
const celebrateBtn = document.getElementById("celebrateBtn");
const typing = document.getElementById("typing");
const music = document.getElementById("bgMusic");

const sections = document.querySelectorAll(".hidden");

// ============================
// LETTER
// ============================

const letter = `Dear Shagun,

Happy Birthday Wifey 💗

Today is one of the most special days of my life because it's your birthday.

Even though we are far away from each other, not a single day passes without you being on my mind.

Your smile, your care, your little talks and even your silly moments make my world brighter.

I wish I could celebrate this day beside you.

Until that day comes, I hope this little surprise makes you smile.

Always stay happy.

Always keep shining.

And always remember...

You are deeply loved.

Happy Birthday once again.

I Love You ❤️

Forever Yours,
Rohan`;

let i = 0;

function typeLetter() {

    if (i < letter.length) {

        typing.innerHTML += letter.charAt(i);

        i++;

        setTimeout(typeLetter, 35);

    }

}

// ============================
// SCROLL ANIMATION
// ============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.25

});

sections.forEach(section => {

    observer.observe(section);

});

// ============================
// OPEN BUTTON
// ============================

openBtn.addEventListener("click", () => {

    window.scrollTo({

        top: window.innerHeight,

        behavior: "smooth"

    });

    music.play().catch(() => {});

    setTimeout(typeLetter, 1200);

});
// ============================
// PARTICLES
// ============================

const particleContainer = document.getElementById("particles");

function createParticle() {

    const particle = document.createElement("div");

    particle.classList.add("particle");

    const size = Math.random() * 14 + 6;

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.left = Math.random() * 100 + "vw";

    particle.style.animationDuration =
        (Math.random() * 10 + 8) + "s";

    particle.style.animationDelay =
        Math.random() * 5 + "s";

    particleContainer.appendChild(particle);

    setTimeout(() => {

        particle.remove();

    }, 18000);

}

for (let i = 0; i < 60; i++) {

    createParticle();

}

setInterval(createParticle, 250);

// ============================
// FIREWORKS
// ============================

const fireworks = document.getElementById("fireworks");

function launchFireworks() {

    for (let i = 0; i < 180; i++) {

        const fire = document.createElement("div");

        fire.className = "fire";

        fire.style.left = "50%";
        fire.style.top = "50%";

        fire.style.setProperty(
            "--x",
            (Math.random() * 900 - 450) + "px"
        );

        fire.style.setProperty(
            "--y",
            (Math.random() * 900 - 450) + "px"
        );

        fire.style.animationDelay =
            (Math.random() * .7) + "s";

        fireworks.appendChild(fire);

        setTimeout(() => {

            fire.remove();

        }, 2200);

    }

}
// ============================
// CELEBRATE BUTTON
// ============================

celebrateBtn.addEventListener("click", () => {

    launchFireworks();

    setTimeout(() => {

        launchFireworks();

    }, 1200);

});

// ============================
// GALLERY IMAGE ZOOM
// ============================

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        card.classList.toggle("active");

    });

});

// ============================
// PARALLAX HERO EFFECT
// ============================

window.addEventListener("mousemove", (e) => {

    const hero = document.querySelector(".hero-content");

    const x = (window.innerWidth / 2 - e.clientX) / 40;

    const y = (window.innerHeight / 2 - e.clientY) / 40;

    hero.style.transform =
        `translate(${x}px, ${y}px)`;

});

// ============================
// AUTO SHOW HERO
// ============================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

// ============================
// OPTIONAL:
// Auto Fireworks at Midnight
// ============================

const now = new Date();

if (
    now.getDate() === 7 &&
    now.getMonth() === 6
) {

    setTimeout(() => {

        launchFireworks();

    }, 2500);

}

// ============================
// END OF SCRIPT
// ============================

console.log(
    "❤️ Happy Birthday Shagun ❤️"
);