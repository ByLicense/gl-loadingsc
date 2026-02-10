const audio = document.getElementById("bg-audio");
const bar = document.getElementById("bar");
const percentText = document.getElementById("percent");

// Müzik kontrolü ByLicense
window.addEventListener("keydown", function(e) {
    if (e.code === "Space") {
        if (audio.paused) {
            audio.play();
        } else {
            audio.pause();
        }
    }
});

// FiveM yükleme yüzdesi entegrasyonu ByLicense
window.addEventListener('message', function(e) {
    if (e.data.eventName === 'loadProgress') {
        let progress = Math.round(e.data.loadFraction * 100);
        bar.style.width = progress + "%";
        percentText.innerHTML = progress + "%";
    }
});