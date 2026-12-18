document.addEventListener('DOMContentLoaded', function() {

    const timelineVideos = document.querySelectorAll('.timeline-video');
    const AudioContextConstructor = window.AudioContext;
    if (AudioContextConstructor) {
        timelineVideos.forEach((timelineVideo) => {
            let audioContext;
            timelineVideo.addEventListener('play', () => {
                if (!audioContext) {
                    audioContext = new AudioContextConstructor();
                    const source = audioContext.createMediaElementSource(timelineVideo);
                    const gain = audioContext.createGain();
                    gain.gain.value = 2;
                    source.connect(gain);
                    gain.connect(audioContext.destination);
                }
                if (audioContext.state === 'suspended') {
                    audioContext.resume().catch((error) => {
                        console.error('Unable to enable boosted audio for the timeline video.', error);
                    });
                }
            });
        });
    }

    // Cycle through the available photos, leaving ololade.jpeg out of the background.
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroPhotos = [
        'img/pic 1.jpeg',
        'img/pic 2.jpeg',
        'img/pic 3.jpeg',
        'img/pic 4.jpeg'
    ];
    if (heroSlides.length === 2) {
        let currentSlide = 0;
        let nextPhoto = 2;

        window.setInterval(() => {
            const incomingSlide = 1 - currentSlide;
            const preloadedPhoto = new Image();
            preloadedPhoto.onload = () => {
                heroSlides[incomingSlide].src = preloadedPhoto.src;
                heroSlides[incomingSlide].classList.add('is-active');
                heroSlides[currentSlide].classList.remove('is-active');
                currentSlide = incomingSlide;
                nextPhoto = (nextPhoto + 1) % heroPhotos.length;
            };
            preloadedPhoto.src = heroPhotos[nextPhoto];
        }, 5000);
    }

    // Use available portraits wherever placeholder image files are missing.
    const fallbackPhotos = [
        'img/pic 1.jpeg',
        'img/pic 2.jpeg',
        'img/pic 3.jpeg',
        'img/pic 4.jpeg'
    ];
    document.querySelectorAll('img').forEach((image, index) => {
        const useFallback = function () {
            image.removeEventListener('error', useFallback);
            const fallback = fallbackPhotos[index % fallbackPhotos.length];
            image.src = fallback;
            if (image.closest('a')) {
                image.closest('a').href = fallback;
            }
        };
        image.addEventListener('error', useFallback);
        if (image.complete && image.naturalWidth === 0) {
            useFallback();
        }
    });

    // --- Birthday Countdown ---
    const countdownElement = document.getElementById('countdown');

    function updateCountdown() {
        const now = new Date();
        let birthday = new Date(now.getFullYear(), 11, 19);
        if (birthday <= now) {
            birthday = new Date(now.getFullYear() + 1, 11, 19);
        }

        const remainingSeconds = Math.floor((birthday - now) / 1000);
        const days = Math.floor(remainingSeconds / 86400);
        const hours = Math.floor((remainingSeconds % 86400) / 3600);
        const minutes = Math.floor((remainingSeconds % 3600) / 60);
        const seconds = remainingSeconds % 60;

        countdownElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // --- Initialize AOS (Animate on Scroll) ---
    AOS.init({
        duration: 800,
        once: true,
    });

    // --- Hall of Fame Scroller ---
    const hallScroller = document.getElementById('hall-of-fame-scroller');
    const hallScrollLeftBtn = document.getElementById('scroll-left-btn');
    const hallScrollRightBtn = document.getElementById('scroll-right-btn');
    if (hallScroller && hallScrollLeftBtn && hallScrollRightBtn) {
        const card = hallScroller.querySelector('.snap-center');
        const cardWidth = card.offsetWidth + parseInt(getComputedStyle(card.parentElement).gap);

        hallScrollRightBtn.addEventListener('click', () => {
            hallScroller.scrollBy({ left: cardWidth, behavior: 'smooth' });
        });
        hallScrollLeftBtn.addEventListener('click', () => {
            hallScroller.scrollBy({ left: -cardWidth, behavior: 'smooth' });
        });
    }

    // --- Gallery Scroller ---
    const scroller = document.getElementById('lightgallery');
    const scrollLeftBtn = document.getElementById('gallery-scroll-left-btn');
    const scrollRightBtn = document.getElementById('gallery-scroll-right-btn');
    if (scroller && scrollLeftBtn && scrollRightBtn) {
        const card = scroller.querySelector('[data-scroll-card]');
        const cardWidth = card.offsetWidth + parseInt(getComputedStyle(scroller).gap);

        scrollRightBtn.addEventListener('click', () => {
            scroller.scrollBy({ left: cardWidth, behavior: 'smooth' });
        });
        scrollLeftBtn.addEventListener('click', () => {
            scroller.scrollBy({ left: -cardWidth, behavior: 'smooth' });
        });
    }

    // --- Video Uploader ---
    const videoUploadInput = document.getElementById('video-upload');
    const videoPlayer = document.getElementById('video-player');
    const videoUploadLabel = document.getElementById('video-upload-label');

    if(videoUploadInput && videoPlayer && videoUploadLabel) {
        videoUploadLabel.addEventListener('click', () => {
            videoUploadInput.click();
        });

        videoUploadInput.addEventListener('change', (event) => {
            const file = event.target.files[0];
            if (file) {
                const videoURL = URL.createObjectURL(file);
                videoPlayer.src = videoURL;
                videoPlayer.classList.remove('hidden');
                videoUploadLabel.classList.add('hidden');
                videoPlayer.play();
            }
        });
    }


    // --- Sakura Petal Animation ---
    const canvas = document.getElementById('sakura-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let petals = [];
        const numPetals = 50;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        function Petal() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height * 2 - canvas.height;
            this.w = 25 + Math.random() * 15;
            this.h = 20 + Math.random() * 10;
            this.opacity = this.w / 40;
            this.flip = Math.random();
            this.xSpeed = 0.8 + Math.random() * 1.2;
            this.ySpeed = 0.55 + Math.random() * 0.55;
            this.flipSpeed = Math.random() * 0.015;
        }

        Petal.prototype.draw = function() {
            if (this.y > canvas.height || this.x > canvas.width) {
                this.x = -this.w;
                this.y = Math.random() * canvas.height * 2 - canvas.height;
                this.xSpeed = 0.8 + Math.random() * 1.2;
                this.ySpeed = 0.55 + Math.random() * 0.55;
                this.flip = Math.random();
            }
            ctx.globalAlpha = this.opacity;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.bezierCurveTo(this.x + this.w / 2, this.y - this.h / 2, this.x + this.w, this.y, this.x + this.w / 2, this.y + this.h / 2);
            ctx.bezierCurveTo(this.x, this.y + this.h, this.x - this.w / 2, this.y, this.x, this.y);
            ctx.closePath();
            ctx.fillStyle = '#FFB7C5';
            ctx.fill();
        }

        Petal.prototype.update = function() {
            this.x += this.xSpeed;
            this.y += this.ySpeed;
            this.flip += this.flipSpeed;
            this.draw();
        }

        function createPetals() {
            petals = [];
            for (let i = 0; i < numPetals; i++) {
                petals.push(new Petal());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            petals.forEach(petal => {
                petal.update();
            });
            requestAnimationFrame(animate);
        }

        createPetals();
        animate();
    }
});
