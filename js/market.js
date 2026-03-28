/* ================= NAVBAR JS START ================= */
let hamburgerContainer = document.querySelector('#hamburger');

let dropdownBox = document.querySelector('#dropmenu');

let exitIcon = document.querySelector('#exitIcon');

let allAnchorTags = document.querySelectorAll('.lin');

if (hamburgerContainer){
hamburgerContainer.addEventListener('click', function(){
dropdownBox.style.display = 'flex' ;
})
}

 if(exitIcon){
  exitIcon.addEventListener('click', function(){
    dropdownBox.style.display = 'none';
 })
}

    if(allAnchorTags) {
    allAnchorTags.forEach(allAnchorTag => {
    allAnchorTag.addEventListener('click', function(){

        dropdownBox.style.display = 'none';
})
});
}




/* ================= NAVBAR JS END ================= */


// =============BACGROUND DG==============


const canvas = document.getElementById("particles-invest");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

const particlesArray = [];
const numberOfParticles = 80;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width || this.x < 0) {
            this.speedX *= -1;
        }

        if (this.y > canvas.height || this.y < 0) {
            this.speedY *= -1;
        }
    }

    draw() {
        ctx.fillStyle = "rgba(0, 255, 153, 0.7)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray.length = 0;
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particlesArray.forEach(p => {
        p.update();
        p.draw();
    });

    connectParticles();

    requestAnimationFrame(animateParticles);
}

function connectParticles() {
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {

            const dx = particlesArray[a].x - particlesArray[b].x;
            const dy = particlesArray[a].y - particlesArray[b].y;
            const distance = dx * dx + dy * dy;

            if (distance < 10000) {
                ctx.strokeStyle = "rgba(0,255,153,0.08)";
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
    }
}

initParticles();
animateParticles();


// =====================jssssssssssssssssssssssssssssssssssssssss==============


let widget;

function loadChart(symbol, element) {

  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  element.classList.add('active');

  document.getElementById('tradingview_chart').innerHTML = "";

  widget = new TradingView.widget({
    container_id: "tradingview_chart",
    width: "99.5%",
    height: 500,
    symbol: symbol,
    interval: "D",
    timezone: "Etc/UTC",
    theme:  "dark",
    style: "3",
    locale: "en",
    toolbar_bg: "#0f172a",
    enable_publishing: false,
    allow_symbol_change: true,
    hide_side_toolbar: false,
  });
}

// Load default (Crypto)
window.onload = function() {
  loadChart('BINANCE:BTCUSDT', document.querySelector('.tab-btn'));
};









