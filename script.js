function openSurprise() {
    const message = document.getElementById("surprise");

    message.classList.remove("hidden");

    message.innerHTML =
        "You make ordinary days feel special. " +
        "I hope today reminds you how wonderful you are. ♡";
}