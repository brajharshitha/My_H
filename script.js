
document.addEventListener("DOMContentLoaded", () => {

    // Move between birthday pages
    window.nextPage = function(number) {
        document.querySelectorAll(".page").forEach(page => {
            page.classList.remove("active");
        });

        const targetPage = document.getElementById("page" + number);

        if (targetPage) {
            targetPage.classList.add("active");
        }

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Open the gift box
    window.openGift = function() {
        const gift = document.getElementById("giftBox");
        const sticker = document.getElementById("cuteSticker");
        const kisses = document.getElementById("flyingKisses");
        const message = document.getElementById("giftText");
        const button = document.getElementById("openGiftBtn");

        if (!gift || gift.classList.contains("opened")) return;

        gift.classList.add("opened");

        setTimeout(() => {
            if (sticker) sticker.classList.add("show");

            if (kisses) {
                kisses.classList.remove("show");
                void kisses.offsetWidth;
                kisses.classList.add("show");
            }
        }, 550);

        setTimeout(() => {
            if (message) message.classList.remove("hidden");
            if (button) button.classList.add("hidden");
        }, 1500);
    };

    // Background music
    const music = document.getElementById("music");
    const musicBtn = document.getElementById("musicBtn");

    window.toggleMusic = async function() {
        if (!music || !musicBtn) return;

        if (music.paused) {
            try {
                await music.play();
                musicBtn.textContent = "🔊 Music On";
            } catch (error) {
                console.error("Music playback failed:", error);
                musicBtn.textContent = "🎵 Play Music";
                alert("Please add a valid birthday.mp3 file inside your static folder.");
            }
        } else {
            music.pause();
            musicBtn.textContent = "🎵 Play Music";
        }
    };

    // Floating stars
    const starContainer = document.getElementById("stars");

    if (starContainer) {
        for (let i = 0; i < 55; i++) {
            const star = document.createElement("span");

            star.className = "star";
            star.textContent = "✦";
            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";
            star.style.fontSize = (Math.random() * 12 + 5) + "px";
            star.style.animationDelay = Math.random() * 3 + "s";

            starContainer.appendChild(star);
        }
    }

    // Birthday celebration
    window.celebrate = function() {
        const finalText = document.getElementById("finalText");

        if (finalText) {
            finalText.classList.remove("hidden");
        }

        const symbols = ["✨", "🎉", "💛", "⭐", "🎊", "💖"];

        for (let i = 0; i < 100; i++) {
            const item = document.createElement("div");

            item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            item.className = "celebration-piece";
            item.style.left = Math.random() * 100 + "vw";
            item.style.fontSize = (Math.random() * 20 + 12) + "px";
            item.style.animationDuration = (3 + Math.random() * 2) + "s";

            document.body.appendChild(item);

            setTimeout(() => item.remove(), 5500);
        }
    };

});
