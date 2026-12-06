/* =========================
   PAGE NAVIGATION
========================= */

const pages = [
    "home",
    "letter",
    "adore",
    "garden",
    "candles",
    "song",
    "final"
];

let currentPage = 0;
let isTransitioning = false;

function updateNavigation() {

    const backButton = document.getElementById("back-button");
    const indicator = document.getElementById("page-indicator");

    backButton.style.visibility =
        currentPage === 0 ? "hidden" : "visible";

    indicator.textContent =
        (currentPage + 1) + " / " + pages.length;

}

function goTo(pageId) {

    if (isTransitioning) return;

    const nextIndex = pages.indexOf(pageId);

    if (nextIndex === -1 || nextIndex === currentPage) return;

    const current = document.getElementById(pages[currentPage]);
    const next = document.getElementById(pageId);

    isTransitioning = true;

    current.classList.add("page-exit");

    setTimeout(() => {

        current.classList.remove("active-page", "page-exit");

        next.classList.add("active-page");

        currentPage = nextIndex;

        document.body.dataset.page = pageId;

        updateNavigation();

        window.scrollTo(0, 0);

        isTransitioning = false;

    }, 250);

}

function goBack() {

    if (currentPage > 0) {
        goTo(pages[currentPage - 1]);
    }

}

updateNavigation();


/* =========================
   LOVE CARDS
========================= */

function reveal(card) {

    card.classList.toggle("active");

}


/* =========================
   FLOWER GARDEN
========================= */

let flowerCount = 0;

function plantFlower() {

    const garden = document.getElementById("flower-garden");

    const count = document.getElementById("flower-count");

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

    count.textContent =
        "Flowers planted: " + flowerCount;

}


/* =========================
   BLOW THE CANDLES
========================= */

let candlesBlown = false;

function blowCandles() {

    if (candlesBlown) return;

    const flames = document.querySelectorAll(".flame");

    const button = document.getElementById("blow-button");

    const message = document.getElementById("wish-message");

    flames.forEach((flame, index) => {

        setTimeout(() => {

            flame.style.display = "none";

        }, index * 150);

    });

    button.textContent = "Wish made! 💗";

    button.disabled = true;

    message.classList.remove("hidden");

    message.innerHTML =
        "Your wish is on its way to the universe! ✨<br>" +
        "May all your little dreams come true. ♡";

    candlesBlown = true;

    birthdayCelebration();

}


/* =========================
   CONFETTI CELEBRATION
========================= */

function birthdayCelebration() {

    const decorations = [
        "💗",
        "✨",
        "🎀",
        "🌸",
        "🦋",
        "💕",
        "🌷",
        "🐰"
    ];

    for (let i = 0; i < 35; i++) {

        const particle = document.createElement("span");

        particle.textContent =
            decorations[
                Math.floor(Math.random() * decorations.length)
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
   FINAL GIFT
========================= */

let giftOpened = false;

function openGift() {

    if (giftOpened) return;

    const gift = document.getElementById("gift-box");

    const message = document.getElementById("gift-message");

    const instruction = document.getElementById("gift-instruction");

    giftOpened = true;

    gift.classList.add("opened");

    instruction.textContent = "A little something for you...";

    setTimeout(() => {

        gift.style.display = "none";

        instruction.style.display = "none";

        message.classList.remove("hidden");

        birthdayCelebration();

    }, 600);

}


/* =========================
   INITIAL MESSAGE
========================= */

console.log("A small birthday universe for Anushieeee ♡");