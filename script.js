const fotoList = ["foto1.jpeg", "foto2.jpeg", "foto3.jpeg", "foto4.jpeg"];

const quotes = [
    "Happy Birthday Sayang 💚",
    "As long as you're smiling. I'm happy. Stay happy, my love 🤎",
    "Jadi sahabat aku selamanya yaaa... ✨",
    "I Love You💚"
];

const words = ["HAPPY", "BIRTHDAY", "TO", "SAYANGKU", "💚"];

const heartCoords = [
    {x: 50, y: 15, r: 5},  {x: 35, y: 12, r: -10}, {x: 65, y: 12, r: 10},
    {x: 20, y: 20, r: -20}, {x: 80, y: 20, r: 20},  {x: 10, y: 35, r: -30},
    {x: 90, y: 35, r: 30},  {x: 12, y: 55, r: -15}, {x: 88, y: 55, r: 15},
    {x: 22, y: 72, r: 10},  {x: 78, y: 72, r: -10}, {x: 36, y: 85, r: 25},
    {x: 64, y: 85, r: -25}, {x: 50, y: 94, r: 0},   {x: 42, y: 35, r: -5},
    {x: 58, y: 35, r: 5},   {x: 28, y: 48, r: -12}, {x: 72, y: 48, r: 12}
];

let currentSlide = 0;

const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = "🌱✨🍀💚🍏🤍⭐";
const alphabet = chars.split("");
const fontSize = 16;
const columns = canvas.width / fontSize;
const rainDrops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(13, 20, 16, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#a6cfb2'; 
    ctx.font = fontSize + 'px monospace';
    
    for(let i = 0; i < rainDrops.length; i++) {
        const text = alphabet[Math.floor(Math.random() * alphabet.length)];
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);
        
        if(rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }
        rainDrops[i]++;
    }
}
setInterval(drawMatrix, 35);

function startEverything() {
    // Jalankan musik instrumen bawaan kode otomatis
    playHappyBirthdayTune();
    
    document.getElementById('screen1').classList.remove('active');
    document.getElementById('screen2').classList.add('active');
    
    let num = 3;
    let timer = setInterval(() => {
        num--;
        if(num > 0) {
            document.getElementById('countdown').innerText = num;
        } else {
            clearInterval(timer);
            showCinemaText();
        }
    }, 1000);
}

function showCinemaText() {
    document.getElementById('screen2').classList.remove('active');
    document.getElementById('screen3').classList.add('active');
    
    let index = 0;
    let textTimer = setInterval(() => {
        if(index < words.length) {
            document.getElementById('cinemaText').innerText = words[index];
            index++;
        } else {
            clearInterval(textTimer);
            setupSlideBook();
        }
    }, 1100);
}

function setupSlideBook() {
    document.getElementById('screen3').classList.remove('active');
    document.getElementById('screen4').classList.add('active');
    
    const slideContainer = document.getElementById('photoSlide');
    fotoList.forEach((foto, i) => {
        const img = document.createElement('img');
        img.src = foto;
        if(i === 0) img.classList.add('active');
        slideContainer.appendChild(img);
    });

    document.querySelector('.book-wrapper').addEventListener('click', nextSlide);
}

function nextSlide() {
    const images = document.querySelectorAll('.photo-slide img');
    images[currentSlide].classList.remove('active');
    
    currentSlide++;
    
    if(currentSlide < fotoList.length) {
        images[currentSlide].classList.add('active');
        document.getElementById('quoteBubble').innerText = quotes[currentSlide];
    } else {
        document.getElementById('screen4').classList.remove('active');
        document.getElementById('screen-kuis').classList.add('active');
        initKuisJebakan();
    }
}

function initKuisJebakan() {
    const btnGa = document.getElementById('btn-ga');
    const lari = () => {
        const x = Math.random() * 200 - 100;
        const y = Math.random() * 200 - 100;
        btnGa.style.transform = `translate(${x}px, ${y}px)`;
    };
    btnGa.addEventListener('mouseover', lari);
    btnGa.addEventListener('touchstart', lari);
}

function kuisSelesai() {
    document.getElementById('screen-kuis').classList.remove('active');
    showHeartGalaxy();
    mulaiHujanElemen();
}

function showHeartGalaxy() {
    document.getElementById('screen5').classList.add('active');
    const galaxy = document.getElementById('heartGalaxy');
    
    heartCoords.forEach((coord, index) => {
        const frame = document.createElement('div');
        frame.classList.add('heart-photo');
        
        const img = document.createElement('img');
        img.src = fotoList[index % fotoList.length];
        
        frame.appendChild(img);
        frame.style.left = `${coord.x}%`;
        frame.style.top = `${coord.y}%`;
        frame.style.setProperty('--rot', `${coord.r}deg`);
        
        galaxy.appendChild(frame);
        
        setTimeout(() => {
            frame.classList.add('boom');
        }, index * 150);
    });
    
    setTimeout(() => {
        document.getElementById('btnToCard').classList.remove('hidden');
    }, heartCoords.length * 150 + 400);
}

function goToCardScreen() {
    document.getElementById('screen5').classList.remove('active');
    document.getElementById('screen6').classList.add('active');
}

function openLetter() {
    document.getElementById('letterBox').classList.toggle('open');
}

function mulaiHujanElemen() {
    const emojis = ['🍀', '✨', '💚', '🌱', '🤍'];
    setInterval(() => {
        const item = document.createElement('div');
        item.classList.add('floating-heart');
        item.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        
        item.style.left = Math.random() * 100 + 'vw';
        item.style.setProperty('--duration', Math.random() * 3 + 2 + 's');
        item.style.setProperty('--opacity', Math.random() * 0.6 + 0.4);
        item.style.setProperty('--size', Math.random() * 25 + 15 + 'px');
        
        document.body.appendChild(item);
        setTimeout(() => { item.remove(); }, 4000);
    }, 250);
}

// ==================== GENERATOR AUDIO INSTRUMEN CERIA ====================
function playHappyBirthdayTune() {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [
        {f: 261.63, d: 0.4}, {f: 261.63, d: 0.4}, {f: 293.66, d: 0.8}, {f: 261.63, d: 0.8}, {f: 349.23, d: 0.8}, {f: 329.63, d: 1.6},
        {f: 261.63, d: 0.4}, {f: 261.63, d: 0.4}, {f: 293.66, d: 0.8}, {f: 261.63, d: 0.8}, {f: 392.00, d: 0.8}, {f: 349.23, d: 1.6},
        {f: 261.63, d: 0.4}, {f: 261.63, d: 0.4}, {f: 523.25, d: 0.8}, {f: 440.00, d: 0.8}, {f: 349.23, d: 0.8}, {f: 329.63, d: 0.8}, {f: 293.66, d: 0.8},
        {f: 466.16, d: 0.4}, {f: 466.16, d: 0.4}, {f: 440.00, d: 0.8}, {f: 349.23, d: 0.8}, {f: 392.00, d: 0.8}, {f: 349.23, d: 1.6}
    ];
    
    let time = audioCtx.currentTime + 0.1;
    
    function playMelody() {
        notes.forEach(note => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.type = 'triangle'; // Suara retro imut ceria
            osc.frequency.setValueAtTime(note.f, time);
            
            gain.gain.setValueAtTime(0.15, time);
            gain.gain.exponentialRampToValueAtTime(0.001, time + note.d - 0.05);
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.start(time);
            osc.stop(time + note.d);
            
            time += note.d;
        });
        
        // Loop musik terus-terusan biar ga sepi
        setTimeout(playMelody, (time - audioCtx.currentTime) * 1000);
    }
    
    playMelody();
}