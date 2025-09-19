const simbol = ["🍒", "🍋", "🖕", "🍇", "⭐", "7️⃣"];

const spinSound = document.getElementById("spinSound");
const jackpotSound = document.getElementById("jackpotSound");
const failSound = document.getElementById("failSound");
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const coinContainer = document.querySelector(".coin-container");
const confettiContainer = document.querySelector(".confetti-container");

let skor = 0;
let saldo = 50000; // 💰 saldo awal
let biayaSpin = 5000; // biaya 1 spin
let musicOn = true;
let isSpinning = false;

function acak() {
  return simbol[Math.floor(Math.random() * simbol.length)];
}

function updateSkor(poin) {
  skor += poin;
  document.getElementById("skor").innerText = "Skor: " + skor;
}

function updateSaldo(jumlah) {
  saldo += jumlah;
  const saldoElement = document.querySelector(".saldo-info") || document.getElementById("saldo");
  if (saldoElement) {
    saldoElement.innerText = "Saldo: Rp " + saldo.toLocaleString();
  }
}

function jatuhkanKoin() {
  for (let i = 0; i < 15; i++) {
    let coin = document.createElement("div");
    coin.classList.add("coin");
    coin.innerText = "🪙";
    coin.style.position = "fixed";
    coin.style.left = Math.random() * window.innerWidth + "px";
    coin.style.top = "-20px";
    coin.style.fontSize = (20 + Math.random() * 20) + "px";
    coin.style.zIndex = "1000";
    coin.style.animation = "coinFall 2s ease-out forwards";
    coinContainer.appendChild(coin);
    setTimeout(() => coin.remove(), 2000);
  }
}

function jatuhkanConfetti() {
  for (let i = 0; i < 30; i++) {
    let confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.top = "-10px";
    confetti.style.backgroundColor = ["#ffd700", "#ff6347", "#00ffcc", "#667eea", "#764ba2", "#ff416c"][Math.floor(Math.random() * 6)];
    confetti.style.width = (6 + Math.random() * 6) + "px";
    confetti.style.height = (10 + Math.random() * 10) + "px";
    confetti.style.zIndex = "1000";
    confetti.style.animation = "confettiFall 3s ease-out forwards";
    confettiContainer.appendChild(confetti);
    setTimeout(() => confetti.remove(), 3000);
  }
}

// ✨ fungsi spin dengan efek reel berhenti satu-satu
function putar() {
  if (isSpinning) return;
  
  if (saldo < biayaSpin) {
    document.getElementById("hasil").innerText = "💸 Saldo habis! Tidak bisa spin.";
    document.getElementById("hasil").style.color = "#ff6b6b";
    return;
  }

  isSpinning = true;
  
  // kurangi saldo dulu tiap spin
  updateSaldo(-biayaSpin);

  let kotak = [
    document.getElementById("s1"),
    document.getElementById("s2"),
    document.getElementById("s3")
  ];

  // Tambahkan efek spinning
  kotak.forEach(k => k.classList.add("spin"));
  
  if (spinSound) {
    spinSound.currentTime = 0;
    spinSound.play().catch(() => {});
  }

  let hasil = [];
  document.getElementById("hasil").innerText = "🎰 Spinning...";
  document.getElementById("hasil").style.color = "#fff";

  // fungsi untuk "putar" reel tertentu
  function spinReel(index, durasi) {
    return new Promise(resolve => {
      let count = 0;
      let interval = setInterval(() => {
        kotak[index].innerText = acak();
        count++;
        if (count > durasi) {
          clearInterval(interval);
          let final = acak();
          kotak[index].innerText = final;
          kotak[index].classList.remove("spin");
          hasil[index] = final;
          resolve();
        }
      }, 100); // kecepatan reel
    });
  }

  // jalankan reel 1 → reel 2 → reel 3
  spinReel(0, 10).then(() => {
    return spinReel(1, 15);
  }).then(() => {
    return spinReel(2, 20);
  }).then(() => {
    // cek hasil setelah semua reel berhenti
    cekHasil(hasil, kotak);
    isSpinning = false;
  });
}

function cekHasil([s1, s2, s3], kotak) {
  if (s1 === s2 && s2 === s3) {
    document.getElementById("hasil").innerText = "🎉 JACKPOT!";
    document.getElementById("hasil").style.color = "#00ff88";
    
    if (jackpotSound) {
      jackpotSound.currentTime = 0;
      jackpotSound.play().catch(() => {});
    }
    
    updateSkor(100);
    updateSaldo(20000); // jackpot dapat bonus saldo
    jatuhkanKoin();
    jatuhkanConfetti();
    
    // Efek jackpot pada kotak
    kotak.forEach(k => {
      k.style.boxShadow = "0 0 30px rgba(255, 215, 0, 1)";
      k.style.transform = "scale(1.1)";
    });
    
    setTimeout(() => {
      kotak.forEach(k => {
        k.style.boxShadow = "";
        k.style.transform = "";
      });
    }, 2000);
    
  } else if (s1 === s2 || s2 === s3 || s1 === s3) {
    document.getElementById("hasil").innerText = "👍 Lumayan, dapat 2 sama!";
    document.getElementById("hasil").style.color = "#ffd700";
    updateSkor(20);
    updateSaldo(5000); // dapat balik modal
  } else {
    document.getElementById("hasil").innerText = "😢 Coba lagi!";
    document.getElementById("hasil").style.color = "#ff6b6b";
    
    if (failSound) {
      failSound.currentTime = 0;
      failSound.play().catch(() => {});
    }
    
    updateSkor(-5);
  }
}

function toggleMusic() {
  if (!bgMusic) return;
  
  if (musicOn) {
    bgMusic.pause();
    musicBtn.innerText = "🔈 MUSIK";
  } else {
    bgMusic.play().catch(() => {});
    musicBtn.innerText = "🔊 MUSIK";
  }
  musicOn = !musicOn;
}

// Tambahkan CSS untuk animasi
const style = document.createElement('style');
style.textContent = `
  @keyframes coinFall {
    to {
      transform: translateY(100vh) rotate(720deg);
      opacity: 0;
    }
  }
  
  @keyframes confettiFall {
    to {
      transform: translateY(100vh) rotateZ(360deg);
      opacity: 0;
    }
  }
  
  .controls {
    display: flex;
    justify-content: center;
    gap: 15px;
    margin: 25px 0;
    flex-wrap: wrap;
  }
  
  .saldo-info {
    font-size: 1.4rem;
    margin-top: 20px;
    color: #00ffcc;
    font-weight: 700;
    text-shadow: 0 0 15px rgba(0, 255, 204, 0.6);
  }
  
  .info-panel {
    margin-top: 20px;
  }
`;
document.head.appendChild(style);

// inisialisasi awal saldo
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("skor").innerText = "Skor: " + skor;
  updateSaldo(0); // untuk mengatur tampilan saldo awal
  
  // Auto play background music (opsional)
  if (bgMusic) {
    bgMusic.volume = 0.3;
    // bgMusic.play().catch(() => {}); // uncomment jika ingin auto play
  }
});