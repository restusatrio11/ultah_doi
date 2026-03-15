const story = [
    {
        id: 1,
        text: "Hai! Akhirnya kamu buka juga websitenya... Selamat datang ya!",
        expression: "senyum",
        choices: [
            { text: "Makasih! Kok ada ginian?", next: 2 }
        ]
    },
    {
        id: 2,
        name: "Restu",
        text: "Selamat ulang tahun yang ke-24 ya, Ayaang sayang... 🎉",
        expression: "senyumbahagia",
        choices: [
            { text: "Makasih Dudu...", next: 3 }
        ]
    },
    {
        id: 3,
        name: "Restu",
        text: "Gak kerasa ya waktu jalan terus, dan sekarang Bubu udah masuk di angka yang makin dewasa. Sebenernya rasanya berat banget hari ini aku gak bisa langsung ada di samping Ayaang buat ngerayain bareng...",
        expression: "agaksedih",
        choices: [
            { text: "Iya, aku juga kangen...", next: 4 }
        ]
    },
    {
        id: 4,
        name: "Restu",
        text: "...tapi doa aku gak pernah putus buat Motki dari sini. Aku mau bilang makasih banyak ya, sayang... makasih udah milih aku buat nemenin hari-hari Motki.",
        expression: "senyum",
        choices: [
            { text: "Sama-sama sayang.", next: 5 }
        ]
    },
    {
        id: 5,
        name: "Restu",
        text: "Makasih udah sesabar itu ngadepin aku, dan makasih udah jadi rumah paling nyaman buat aku pulang meski sekarang kita lagi jarak jauh dulu.",
        expression: "malu",
        choices: [
            { text: "Next", next: 6 }
        ]
    },
    {
        id: 6,
        name: "Restu",
        text: "Di umur 24 ini, doa aku cuma satu: semoga Ayaang selalu bahagia lahir batin, selalu sehat, dan dilancarkan semua niat baiknya.",
        expression: "bahagia",
        choices: [
            { text: "Amin ya Allah...", next: 7 }
        ]
    },
    {
        id: 7,
        name: "Restu",
        text: "Aku pengen banget kita terus bareng-bareng, saling nguatin, apalagi buat semua langkah besar kita ke depan. Sabar ya sayang, tahan kangennya sebentar lagi...",
        expression: "percayadiri",
        choices: [
            { text: "Aku sabar kok demi kita.", next: 8 }
        ]
    },
    {
        id: 8,
        name: "Restu",
        text: "...karena besok pas kita ketemu, aku mau ajak Bubu jalan buat cari cincin kita. Aku pengen hari itu jadi awal yang bener-bener nyata buat masa depan kita berdua.",
        expression: "senyumbahagia",
        choices: [
            { text: "Beneran?! Serius?", next: 9 }
        ]
    },
    {
        id: 9,
        name: "Restu",
        text: "Iya, serius sayang. Aku janji bakal terus belajar jadi yang terbaik buat Ayaang. I love you more than words can say, sayangku. Sampai ketemu besok ya, Bubu!",
        expression: "malu",
        choices: [
            { text: "I love you more, Dudu! ❤️", next: "gift" }
        ]
    }
];

let giftClickCount = 0;
const ringRevealSound = new Audio('https://assets.mixkit.co/active_storage/sfx/1381/1381-preview.mp3'); // Sound 'Ting' Berlian/Sparkle
const shakeSound = new Audio('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'); // Thump sound
const typingSound = new Audio('https://assets.mixkit.co/active_storage/sfx/2536/2536-preview.mp3'); // Typing blip
typingSound.volume = 0.3;
let typeTimeout;

let currentNode = 0;
const dialogueText = document.getElementById('dialogue-text');
const choicesContainer = document.getElementById('choices-container');
const charImg = document.getElementById('character-img');
const namePlate = document.getElementById('name-plate');
const bgMusic = document.getElementById('bg-music');
const startScreen = document.getElementById('start-screen');
const giftModal = document.getElementById('gift-modal');
const carouselModal = document.getElementById('carousel-modal');
const photoDisplay = document.getElementById('photo-display');
const finalMessage = document.getElementById('final-message');

const photos = [
    "foto/20220125_154311.jpg",
    "foto/20220818_143231.jpg",
    "foto/20220821_073434.jpg",
    "foto/20220821_074442.jpg",
    "foto/20220924_104633.jpg",
    "foto/20221022_114708.jpg",
    "foto/20230322_095611.jpg",
    "foto/DSC_0001.JPG",
    "foto/DSC_0063.JPG",
    "foto/IMG_0143.JPG",
    "foto/IMG_0301.JPG",
    "foto/IMG_0318.JPG",
    "foto/IMG_0344.JPG",
    "foto/IMG_7022.JPG",
    "foto/IMG_8527.JPG",
    "foto/IMG_9088.JPG",
    "foto/WhatsApp Image 2026-03-10 at 5.13.34 PM.jpeg"
];

document.getElementById('start-btn').addEventListener('click', () => {
    startScreen.classList.add('fade-out');
    bgMusic.play().catch(e => console.log("Audio play deferred", e));
    setTimeout(() => {
        startScreen.classList.add('hidden');
        showNode(1);
    }, 500);
});

function showNode(nodeId) {
    const node = story.find(n => n.id === nodeId);
    if (!node) return;

    // Update name plate if exists
    namePlate.innerText = node.name || "Restu";

    // Change character expression with better transition
    const nextImg = `karakter/${node.expression}.png`;
    
    // Simple transition: fade out, change src, fade in
    charImg.style.opacity = 0;
    
    setTimeout(() => {
        charImg.src = nextImg;
        charImg.onload = () => {
            charImg.style.opacity = 1;
        };
    }, 300);

    // Typewriter effect
    typeWriter(node.text);

    // Clear and show choices
    choicesContainer.innerHTML = '';
    node.choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.innerText = choice.text;
        btn.addEventListener('click', () => {
            if (choice.next === "gift") {
                giftModal.classList.remove('hidden');
                // Auto-stop music or change if needed
            } else {
                showNode(choice.next);
            }
        });
        choicesContainer.appendChild(btn);
    });
}

function typeWriter(text) {
    if (typeTimeout) clearTimeout(typeTimeout); // Stop previous typing
    dialogueText.innerHTML = '';
    let i = 0;
    const speed = 40;

    function type() {
        if (i < text.length) {
            dialogueText.innerHTML += text.charAt(i);
            
            // Play typing sound (blip)
            if (text.charAt(i) !== ' ') {
                typingSound.currentTime = 0;
                typingSound.play().catch(e => {});
            }
            
            i++;
            typeTimeout = setTimeout(type, speed);
        }
    }
    type();
}

const giftBox = document.querySelector('.gift-box');
const ringImg = document.getElementById('ring-img');
const flashOverlay = document.createElement('div');
flashOverlay.className = 'flash-overlay';
document.body.appendChild(flashOverlay);

giftBox.addEventListener('click', () => {
    giftClickCount++;
    
    if (giftClickCount < 3) {
        giftBox.classList.add('shake');
        shakeSound.play();
        setTimeout(() => giftBox.classList.remove('shake'), 500);
    } else if (giftClickCount === 3) {
        handleGiftReveal();
    }
});

function handleGiftReveal() {
    giftBox.classList.add('shake-heavy');
    shakeSound.play();
    document.querySelector('.gift-hint').style.display = 'none';
    
    setTimeout(() => {
        flashOverlay.classList.add('active');
        ringRevealSound.play();
        
        setTimeout(() => {
            giftBox.innerHTML = '💍';
            giftBox.style.fontSize = 'min(20rem, 50vw)';
            giftBox.classList.remove('shake-heavy');
            giftBox.classList.add('glow');
            
            const msg = document.querySelector('.gift-message');
            msg.innerText = "Cincin ini lamaran aku buat kamu... Besok kita cari bareng ya!";
            msg.style.display = 'block';
            
            document.getElementById('close-gift').classList.remove('hidden');
            flashOverlay.classList.remove('active');
        }, 300);
    }, 1000);
}

document.getElementById('close-gift').addEventListener('click', () => {
    giftModal.classList.add('hidden');
    startCarousel();
});

function startCarousel() {
    carouselModal.classList.remove('hidden');
    let currentPhoto = 0;

    function showNextPhoto() {
        if (currentPhoto < photos.length) {
            photoDisplay.style.backgroundImage = `url('${photos[currentPhoto]}')`;
            photoDisplay.classList.add('active');
            
            setTimeout(() => {
                if (currentPhoto < photos.length - 1) {
                    photoDisplay.classList.remove('active');
                    setTimeout(() => {
                        currentPhoto++;
                        showNextPhoto();
                    }, 2000); // Wait for fade out
                } else {
                    // Last photo
                    setTimeout(() => {
                        finalMessage.classList.remove('hidden');
                    }, 2000);
                }
            }, 4000); // Show photo for 4s (slower)
        }
    }

    showNextPhoto();
}

document.getElementById('restart-game').addEventListener('click', () => {
    carouselModal.classList.add('hidden');
    // Set final dialog state
    dialogueText.innerHTML = "I love you, sampai ketemu di Semarang ya sayang! ❤️";
    charImg.src = `karakter/senyumbahagia.png`;
    choicesContainer.innerHTML = '';
    namePlate.innerText = "Restu";
});
