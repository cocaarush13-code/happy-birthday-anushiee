/* =========================
   1. SECTION NAVIGATION
========================= */

function goTo(sectionId) {

    const section = document.getElementById(sectionId);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

}


/* =========================
   2. REVEAL LOVE MESSAGES
========================= */

function reveal(card) {

    card.classList.toggle("active");

}


/* =========================
   3. FLOWER GARDEN
========================= */

let flowerCount = 0;

function plantFlower() {

    const garden = document.getElementById("flower-garden");

    const flowers = [
        "🌷",
        "🌸",
        "🌼",
        "🌻",
        "💐",
        "🌺",
        "🪻",
        "🌹"
    ];

    const flower = document.createElement("span");

    flower.textContent =
        flowers[flowerCount % flowers.length];

    garden.appendChild(flower);

    flowerCount++;

    if (flowerCount === 1) {
        garden.innerHTML = "";
        garden.appendChild(flower);
    }

}


/* =========================
   4. BLOW THE CANDLES
========================= */

let candlesBlown = false;

function blowCandles() {

    if (candlesBlown) return;

    const flames = document.querySelectorAll(".flame");

    const button = document.getElementById("blow-button");

    const message = document.getElementById("wish-message");

    // Extinguish all candle flames
    flames.forEach((flame, index) => {

        setTimeout(() => {

            flame.style.display = "none";

        }, index * 150);

    });

    // Update button
    button.textContent = "Wish made! 💗";
    button.disabled = true;

    // Show birthday wish
    message.classList.remove("hidden");

    message.innerHTML =
        "Your wish is on its way to the universe! ✨<br>" +
        "May all your little dreams come true. ♡";

    candlesBlown = true;

    // Birthday celebration
    birthdayCelebration();

}


/* =========================
   5. BIRTHDAY CELEBRATION
========================= */

function birthdayCelebration() {

    const celebration = [
        "💗",
        "✨",
        "🎀",
        "🌸",
        "🦋",
        "💕",
        "🌷",
        "🐰"
    ];

    for (let i = 0; i < 24; i++) {

        const particle = document.createElement("span");

        particle.textContent =
            celebration[
                Math.floor(Math.random() * celebration.length)
            ];

        particle.style.position = "fixed";

        particle.style.left =
            Math.random() * 100 + "vw";

        particle.style.top = "-40px";

        particle.style.fontSize =
            (18 + Math.random() * 18) + "px";

        particle.style.pointerEvents = "none";

        particle.style.zIndex = "9999";

        particle.style.transition =
            "transform 3s ease-in, opacity 3s ease-in";

        document.body.appendChild(particle);

        setTimeout(() => {

            particle.style.transform =
                "translateY(110vh) rotate(360deg)";

            particle.style.opacity = "0";

        }, 100);

        setTimeout(() => {

            particle.remove();

        }, 3300);

    }

}


/* =========================
   6. WELCOME MESSAGE
========================= */

console.log("A little birthday surprise for Anushmita ♡");