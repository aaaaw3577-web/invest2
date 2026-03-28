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


// JSSSSSSSSSSSSSSSSSSSSS===========================


const assetCards = document.querySelectorAll(".asset-card");
const plansSection = document.getElementById("plansSection");
const plansTitle = document.getElementById("plansTitle");
const plansContainer = document.getElementById("plansContainer");

const plansData = {
    crypto: {
        Weekly: {
            standard: {
                roi: 10,
                min: 2000,
                risk: "High",
                durationDays: 7
            },
            premium: {
                roi: 17,
                min: 5000,
                risk: "High",
                durationDays: 7
            }
        },
        Monthly: {
            standard: {
                roi: 14,
                min: 3000,
                risk: "Medium",
                durationDays: 30
            },
            premium: {
                roi: 22,
                min: 6000,
                risk: "Medium",
                durationDays: 30
            }
        },
        Annual: {
            standard: {
                roi: 27,
                min: 3000,
                risk: "Medium",
                durationDays: 365
            },
            premium: {
                roi: 42,
                min: 6000,
                risk: "Medium",
                durationDays: 365
            }
        }
    },

    realestate: {
        "6 Months": {
            standard: {
                roi: 12,
                min: 2000,
                risk: "Low",
                durationDays: 180
            },
            premium: {
                roi: 20,
                min: 5000,
                risk: "Low",
                durationDays: 180
            }
        },
        Annual: {
            standard: {
                roi: 24,
                min: 2000,
                risk: "Low",
                durationDays: 365
            },
            premium: {
                roi: 37,
                min: 5000,
                risk: "Low",
                durationDays: 365
            }
        }
    },

    stocks: {
        "3 Months": {
            standard: {
                roi: 8,
                min: 2000,
                risk: "Medium",
                durationDays: 90
            },
            premium: {
                roi: 13,
                min: 5000,
                risk: "Medium",
                durationDays: 90
            }
        },
        "6 Months": {
            standard: {
                roi: 14,
                min: 2000,
                risk: "Medium",
                durationDays: 180
            },
            premium: {
                roi: 20,
                min: 5000,
                risk: "Medium",
                durationDays: 180
            }
        },
        Annual: {
            standard: {
                roi: 22,
                min: 2000,
                risk: "Medium",
                durationDays: 365
            },
            premium: {
                roi: 34,
                min: 5000,
                risk: "Medium",
                durationDays: 365
            }
        }
    }
};

assetCards.forEach(card => {

    card.addEventListener("click", () => {

        assetCards.forEach(c => c.classList.remove("active"));
        card.classList.add("active");

        const selectedAsset = card.dataset.asset;

        plansTitle.textContent =
            selectedAsset === "crypto" ? "Crypto Investment Plans" :
            selectedAsset === "realestate" ? "Real Estate Investment Plans" :
            "Stock Investment Plans";

        generatePlans(selectedAsset);

        plansSection.classList.add("active");
        plansSection.scrollIntoView({ behavior: "smooth" });

    });

});

function generatePlans(asset) {

    plansContainer.innerHTML = "";

    const assetPlans = plansData[asset];
    if (!assetPlans) return;

    Object.keys(assetPlans).forEach(duration => {

        const durationData = assetPlans[duration];

        const durationBlock = document.createElement("div");
        durationBlock.classList.add("duration-block");

        durationBlock.innerHTML = `
            <h3 class="duration-title">${duration}</h3>

            <div class="duration-plans">

                ${createPlanCard("Standard", durationData.standard)}
                ${createPlanCard("Premium", durationData.premium, true)}

            </div>
        `;

        plansContainer.appendChild(durationBlock);
    });

}



function createPlanCard(type, data, isPremium = false) {

    return `
        <div class="plan-card ${isPremium ? "premium" : ""}">
            <h4>${type} Plan</h4>
            <p class="roi">${data.roi}% ROI</p>
            <p class="min">Minimum: $${data.min}</p>
            <p class="risk risk-${data.risk.toLowerCase()}">
                Risk: ${data.risk}
            </p>

            <div class="plan-actions">
                <button class="plan-btn ${isPremium ? "primary" : ""}">
                    Invest Now
                </button>

                <button class="calc-btn"
                    onclick="openCalculator(${data.roi}, ${data.min}, ${data.durationDays})">
                    Calculator
                </button>
            </div>
        </div>
    `;
}


// ==================CACULATORO =====================

let currentROI = 0;
let currentMin = 0;
let currentDuration = 0;

const overlay = document.getElementById("calculatorOverlay");
const modal = document.querySelector(".calculator-modal");
const amountInput = document.getElementById("investmentAmount");
const profitResult = document.getElementById("profitResult");
const lockInfo = document.getElementById("lockInfo");
const compoundToggle = document.getElementById("compoundToggle");

function openCalculator(roi, min, duration) {
    currentROI = roi;
    currentMin = min;
    currentDuration = duration;

    overlay.classList.add("active");

    amountInput.value = min;
    amountInput.focus();
}

function closeCalculator() {
    overlay.classList.remove("active");

    setTimeout(() => {
        amountInput.value = "";
        profitResult.innerText = "";
        lockInfo.innerText = "";
        compoundToggle.checked = false;
    }, 300);
}

function calculateProfit() {
    let amount = Number(amountInput.value);

    if (amount < currentMin) {
        amountInput.value = currentMin;
        amount = currentMin;
    }

    let total;

    if (compoundToggle.checked) {
        total = amount * Math.pow((1 + currentROI / 100), 1);
    } else {
        total = amount + (amount * currentROI / 100);
    }

    animateCounter(total);

    lockInfo.innerText = `Capital locked for ${currentDuration} days`;

    setTimeout(() => {
        closeCalculator();
    }, 3000);
}

function animateCounter(target) {
    let start = 0;
    const duration = 1000;
    const startTime = performance.now();

    function update(currentTime) {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const value = Math.floor(progress * target);

        profitResult.innerText = `Estimated Return: $${value.toLocaleString()}`;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            profitResult.innerText = `Estimated Return: $${target.toLocaleString()}`;
        }
    }

    requestAnimationFrame(update);
}



// ==================ADD THIS FOR DRAGGABLE MODAL==================

let isDragging = false;
let offsetX, offsetY;

const header = document.querySelector(".calculator-header");

header.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.clientX - modal.offsetLeft;
    offsetY = e.clientY - modal.offsetTop;
});

document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    modal.style.position = "fixed";
    modal.style.left = (e.clientX - offsetX) + "px";
    modal.style.top = (e.clientY - offsetY) + "px";
});

document.addEventListener("mouseup", () => {
    isDragging = false;
});
