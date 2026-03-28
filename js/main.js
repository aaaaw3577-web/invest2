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


// ================= PROFESSIONAL CRYPTO ICON PARTICLES =================
const canvas = document.getElementById('crypto-particles');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Load crypto icons
const cryptoIconsSrc = [
    'https://cryptologos.cc/logos/bitcoin-btc-logo.png?v=025',
    // 'https://cryptologos.cc/logos/ethereum-eth-logo.png?v=025',
    'https://cryptologos.cc/logos/tether-usdt-logo.png?v=025',
    // 'https://cryptologos.cc/logos/solana-sol-logo.png?v=025',
    // 'https://cryptologos.cc/logos/cardano-ada-logo.png?v=025'
];

const cryptoImages = [];
cryptoIconsSrc.forEach(src => {
    const img = new Image();
    img.src = src;
    cryptoImages.push(img);
});

// Particle class with rotation & opacity
class CryptoParticle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 20 + 15;
        this.speedX = (Math.random() - 0.3) * 0.3;
        this.speedY = (Math.random() - 0.3) * 0.3;
        this.opacity = Math.random() * 0.3 + 0.1;
        this.opacitySpeed = Math.random() * 0.004 + 0.002;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.7) * 0.07;
        this.image = cryptoImages[Math.floor(Math.random() * cryptoImages.length)];
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
        this.opacity += this.opacitySpeed;
        if (this.opacity > 0.8 || this.opacity < 0.3) this.opacitySpeed *= -1;

        // Wrap around
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.drawImage(this.image, -this.size/2, -this.size/2, this.size, this.size);
        ctx.restore();
    }
}

// Create particles
const cryptoParticlesArray = [];
const particleCount = 20; // fewer for professional mature look

for (let i = 0; i < particleCount; i++) {
    cryptoParticlesArray.push(new CryptoParticle());
}

// Animate particles
function animateCryptoParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    cryptoParticlesArray.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateCryptoParticles);
}

animateCryptoParticles();




// ================= CRYPTO ICON PARTICLES END=================



// ================= RELIABLE CRYPTO TICKER =================
const tickerContainer = document.getElementById('ticker-container');

const coins = [
  {id:'bitcoin', symbol:'BTC', icon:'https://assets.coingecko.com/coins/images/1/thumb/bitcoin.png'},
  {id:'ethereum', symbol:'ETH', icon:'https://assets.coingecko.com/coins/images/279/thumb/ethereum.png'},
  {id:'tether', symbol:'USDT', icon:'https://assets.coingecko.com/coins/images/325/thumb/Tether-logo.png'},
  {id:'binancecoin', symbol:'BNB', icon:'https://assets.coingecko.com/coins/images/825/thumb/binance-coin-logo.png'},
  {id:'usd-coin', symbol:'USDC', icon:'https://assets.coingecko.com/coins/images/6319/thumb/USD_Coin_icon.png'},
  {id:'solana', symbol:'SOL', icon:'https://assets.coingecko.com/coins/images/4128/thumb/solana.png'},
  {id:'cardano', symbol:'ADA', icon:'https://assets.coingecko.com/coins/images/975/thumb/cardano.png'},
  {id:'ripple', symbol:'XRP', icon:'https://assets.coingecko.com/coins/images/44/thumb/xrp-symbol-white-128.png'},
  {id:'dogecoin', symbol:'DOGE', icon:'https://assets.coingecko.com/coins/images/5/thumb/dogecoin.png'},
  {id:'polkadot', symbol:'DOT', icon:'https://assets.coingecko.com/coins/images/12171/thumb/polkadot.png'},
  {id:'litecoin', symbol:'LTC', icon:'https://assets.coingecko.com/coins/images/2/thumb/litecoin.png'},
  {id:'avalanche-2', symbol:'AVAX', icon:'https://assets.coingecko.com/coins/images/12559/thumb/Avax.png'},
  {id:'shiba-inu', symbol:'SHIB', icon:'https://assets.coingecko.com/coins/images/11939/thumb/shiba.png'},
  {id:'tron', symbol:'TRX', icon:'https://assets.coingecko.com/coins/images/1094/thumb/TRON.png'},
  {id:'dai', symbol:'DAI', icon:'https://assets.coingecko.com/coins/images/9956/thumb/4943.png'},
  {id:'chainlink', symbol:'LINK', icon:'https://assets.coingecko.com/coins/images/877/thumb/chainlink-new-logo.png'},
  {id:'polygon', symbol:'MATIC', icon:'https://assets.coingecko.com/coins/images/4713/thumb/matic-token-icon.png'},
  {id:'cosmos', symbol:'ATOM', icon:'https://assets.coingecko.com/coins/images/1481/thumb/cosmos_hub.png'},
  {id:'monero', symbol:'XMR', icon:'https://assets.coingecko.com/coins/images/69/thumb/monero_logo.png'},
  {id:'algorand', symbol:'ALGO', icon:'https://assets.coingecko.com/coins/images/4380/thumb/download.png'},
  {id:'vechain', symbol:'VET', icon:'https://assets.coingecko.com/coins/images/1138/thumb/vechain.png'},
  {id:'stellar', symbol:'XLM', icon:'https://assets.coingecko.com/coins/images/100/thumb/stellar.png'},
  {id:'uniswap', symbol:'UNI', icon:'https://assets.coingecko.com/coins/images/12504/thumb/uniswap-uni.png'},
  {id:'theta-token', symbol:'THETA', icon:'https://assets.coingecko.com/coins/images/2538/thumb/theta-token-logo.png'},
  {id:'filecoin', symbol:'FIL', icon:'https://assets.coingecko.com/coins/images/12817/thumb/filecoin.png'},
  {id:'tezos', symbol:'XTZ', icon:'https://assets.coingecko.com/coins/images/976/thumb/Tezos-logo.png'},
  {id:'eos', symbol:'EOS', icon:'https://assets.coingecko.com/coins/images/738/thumb/eos-eos-logo.png'},
  {id:'aave', symbol:'AAVE', icon:'https://assets.coingecko.com/coins/images/12645/thumb/AAVE.png'},
  {id:'fantom', symbol:'FTM', icon:'https://assets.coingecko.com/coins/images/4001/thumb/Fantom.png'},
  {id:'maker', symbol:'MKR', icon:'https://assets.coingecko.com/coins/images/1364/thumb/Mark_Maker.png'}
];


// Fetch CoinGecko icons
async function createTickerItems() {
    try {
        const ids = coins.map(c => c.id).join(',');
        const res = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}`);
        const data = await res.json();

        tickerContainer.innerHTML = ''; // clear old

        // Build ticker items
        data.forEach(coin => {
            const item = document.createElement('div');
            item.classList.add('ticker-item');
            item.innerHTML = `
                <img src="${coin.image}" alt="${coin.symbol}" onerror="this.src='https://via.placeholder.com/24';">
                <strong>${coin.symbol}</strong>: $${coin.current_price.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}
            `;
            tickerContainer.appendChild(item);
        });

        // Duplicate for seamless scroll
        data.forEach(coin => {
            const item = document.createElement('div');
            item.classList.add('ticker-item');
            item.innerHTML = `
                <img src="${coin.image}" alt="${coin.symbol}" onerror="this.src='https://via.placeholder.com/24';">
                <strong>${coin.symbol}</strong>: $${coin.current_price.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}
            `;
            tickerContainer.appendChild(item);
        });

        startTickerAnimation();
    } catch(err) {
        console.error('Ticker Error:', err);
        tickerContainer.innerHTML = '<p style="color:red;">Error loading prices</p>';
    }
}

// Smooth seamless scroll
let tickerPos = 0;
function startTickerAnimation() {
    const speed = 0.5; // pixels per frame
    function animate() {
        tickerPos -= speed;
        if(tickerPos <= -tickerContainer.scrollWidth/2) tickerPos = 0; // seamless loop
        tickerContainer.style.transform = `translateX(${tickerPos}px) translateY(-50%)`;
        requestAnimationFrame(animate);
    }
    animate();
}

// Initial load
createTickerItems();

// Refresh every 30s
setInterval(createTickerItems, 30000);


// ================= COUNTER ANIMATION =================
const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
    counter.innerText = '0';

    const updateCounter = () => {
        const target = +counter.getAttribute('data-target');
        const current = +counter.innerText;

        const increment = target / 200;

        if (current < target) {
            counter.innerText = Math.ceil(current + increment);
            setTimeout(updateCounter, 300);
        } else {
            counter.innerText = target;
        }
    };

    updateCounter();
});


// ================= COUNTER ANIMATION END=================



// Optional: modal example for each service card
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
  card.addEventListener('click', () => {
    alert(`You clicked on: ${card.querySelector('h3').innerText}`);
    // Here you can open a modal instead of alert
  });
});


// ================= TESTIMONIALS SHOW MORE / SHOW LESS =================
const showMoreBtn = document.querySelector('.show-more-btn');
const testimonialCards = document.querySelectorAll('.testimonials-container .testimonial-card');

showMoreBtn.addEventListener('click', () => {
  let hiddenCards = Array.from(testimonialCards).filter(card => !card.classList.contains('visible'));
  
  if(hiddenCards.length > 0) {
    // Show hidden testimonials
    hiddenCards.forEach(card => card.classList.add('visible'));
    showMoreBtn.innerText = "Show Less";
  } else {
    // Hide extra testimonials
    testimonialCards.forEach((card, index) => {
      if(index >= 4) card.classList.remove('visible');
    });
    showMoreBtn.innerText = "Show More";
  }
});













// {/* <script> */}
// const sections = document.querySelectorAll('section');

// window.addEventListener('scroll', () => {
//   sections.forEach(section => {
//     const top = section.getBoundingClientRect().top;
//     if (top < window.innerHeight - 100) {
//       section.classList.add('show');
//     }
//   });
// });
// // </script>
