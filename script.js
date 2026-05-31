let balance = 5000000;
let history = [];

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function showLogin() { showPage('login'); }
function showRegister() { alert("Register simulasi\nUsername: demo\nPassword: 123"); showLogin(); }

function login() {
  const name = document.getElementById('username').value || "Player";
  document.getElementById('user-name').textContent = name;
  showPage('dashboard');
  updateBalance();
}

function updateBalance() {
  document.getElementById('balance').textContent = balance.toLocaleString('id-ID');
}

function spin() {
  if (balance < 10000) return alert("Saldo kurang!");

  balance -= 10000;
  updateBalance();

  const reels = ['🍒','🔔','⭐','🍋','💎','7️⃣','🍉','🌟'];
  const r1 = reels[Math.floor(Math.random()*reels.length)];
  const r2 = reels[Math.floor(Math.random()*reels.length)];
  const r3 = reels[Math.floor(Math.random()*reels.length)];

  document.getElementById('reel1').textContent = r1;
  document.getElementById('reel2').textContent = r2;
  document.getElementById('reel3').textContent = r3;

  let win = 0;
  if (r1 === r2 && r2 === r3) {
    win = (r1 === '🌟' || r1 === '7️⃣') ? 2000000 : 500000;
    alert(`🎉 JACKPOT! Menang Rp ${win.toLocaleString('id-ID')}`);
  } else if (r1 === r2 || r2 === r3 || r1 === r3) {
    win = 50000;
    alert(`✅ Menang Rp 50.000`);
  }

  if (win > 0) balance += win;
  updateBalance();

  history.unshift(`${r1} ${r2} ${r3} | ${win > 0 ? '+'+win : 'Lose'}`);
  document.getElementById('history').innerHTML = history.map(h => `<li>${h}</li>`).join('');
}

function playGame() { showPage('game'); }
function backToDashboard() { showPage('dashboard'); }
function backToLanding() { showPage('landing'); }
function logout() { showPage('landing'); }

showPage('landing');