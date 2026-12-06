// =====================================
// A SMALL BDAY UNIVERSE FOR ANUSHIEEE
// =====================================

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


// =====================================
// PAGE NAVIGATION
// =====================================

function goTo(pageId) {

    if (isTransitioning) return;

    const nextIndex = pages.indexOf(pageId);

    if (nextIndex === -1 || nextIndex === currentPage) return;

    const current = document.getElementById(pages[currentPage]);
    const next = document.getElementById(pageId);

    if (!current || !next) {
        console.error("Page not found:", pageId);
        return;
    }

    isTransitioning = true;

    current.classList.add("page-exit");

    setTimeout(() => {

        current.classList.remove("active-page", "page-exit");

        next.classList.add("active-page");

        currentPage = nextIndex;

        document.body.dataset.page = pageId;

        window.scrollTo(0, 0);

        updateNavigation();

        isTransitioning = false;

    }, 450);
}


// =====================================
// BACK BUTTON
// =====================================

function goBack() {

    if (currentPage > 0) {
        goTo(pages[currentPage - 1]);
    }

}


// =====================================
// UPDATE PAGE INDICATOR
// =====================================

function updateNavigation() {

    const backButton = document.getElementById("back-button");
    const pageIndicator = document.getElementById("page-indicator");

    if (backButton) {
        backButton.style.display =
            currentPage === 0 ? "none" : "block";
    }

    if (pageIndicator) {
        pageIndicator.textContent =
            `${currentPage + 1} / ${pages.length}`;
    }

}


// =====================================
// REVEAL HIDDEN MESSAGE
// =====================================

function reveal() {

    const message = document.getElementById("wish-message");

    if (message) {
        message.classList.remove("hidden");
    }

}


// =====================================
// FLOWER GARDEN
// =====================================

let flowerCount = 0;

function plantFlower() {

    const garden = document.getElementById("flower-garden");

    if (!garden) return;

    const flowers = [
        "🌷",
        "🌸",
        "🌻",
        "🌼",
        "🌹",
        "💐",
        "🌺"
    ];

    const flower = document.createElement("span");

    flower.textContent =
        flowers[flowerCount % flowers.length];

    flower.className = "planted-flower";

    garden.appendChild(flower);

    flowerCount++;

}


// =====================================
// BLOW THE CANDLES
// =====================================

function blowCandles() {

    const flames = document.querySelectorAll(".flame");

    flames.forEach((flame, index) => {

        setTimeout(() => {
            flame.style.opacity = "0";
            flame.style.transform = "scale(0)";
        }, index * 150);

    });

    const message = document.getElementById("candle-message");

    if (message) {
        setTimeout(() => {
            message.classList.remove("hidden");
        }, 800);
    }

    birthdayCelebration();

}


// =====================================
// BIRTHDAY CONFETTI
// =====================================

function birthdayCelebration() {

    const emojis = [
        "🎉",
        "💗",
        "✨",
        "🎀",
        "🌸",
        "💕"
    ];

    for (let i = 0; i < 35; i++) {

        const confetti = document.createElement("span");

        confetti.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        confetti.style.position = "fixed";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.top = "-30px";

        confetti.style.fontSize =
            (Math.random() * 15 + 15) + "px";

        confetti.style.zIndex = "9999";

        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const duration = Math.random() * 2500 + 2000;

        confetti.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform:
                        `translateY(110vh) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "ease-in"
            }
        );

        setTimeout(() => {
            confetti.remove();
        }, duration);

    }

}


// =====================================
// OPEN THE FINAL GIFT
// =====================================

function openGift() {

    const giftBox = document.getElementById("gift-box");
    const giftMessage = document.getElementById("gift-message");

    if (giftBox) {
        giftBox.classList.add("opened");
    }

    if (giftMessage) {
        giftMessage.classList.remove("hidden");
    }

    birthdayCelebration();

}


// =====================================
// INITIAL SETUP
// =====================================

function initializeWebsite() {

    updateNavigation();

    const giftBox = document.getElementById("gift-box");

    if (giftBox) {
        giftBox.addEventListener("click", openGift);
    }

    console.log("A small bday universe for Anushieee");

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeWebsite
    );

} else {

    initializeWebsite();

}