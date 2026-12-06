const similarities = [
  'We both love KitKat',
  'Our moms talk to us the same way',
  'Jainism matters to both of us',
  'We both just like being around each other',
  'Somehow we get each other without explaining',
  'Our favourite place is wherever the other one is',
];
const grid = document.getElementById('grid');
similarities.forEach((s, i) => {
  const d = document.createElement('div');
  d.className = 'bf-reveal bf-card';
  d.innerHTML = '<span class="bf-num">' + String(i + 1).padStart(2, '0') + '</span><p></p>';
  d.querySelector('p').textContent = s;
  grid.appendChild(d);
});

const hearts = document.getElementById('hearts');
for (let i = 0; i < 14; i++) {
  const s = document.createElement('span');
  s.textContent = ['♥', '✦', '♡'][i % 3];
  s.style.left = (i * 73) % 100 + '%';
  s.style.animationDelay = (i * 1.3) % 9 + 's';
  s.style.animationDuration = 9 + ((i * 7) % 6) + 's';
  s.style.fontSize = 12 + ((i * 5) % 18) + 'px';
  hearts.appendChild(s);
}

const lines = ['Tap a finger to break it off.', 'Snap. One down.', 'Two fingers. Halfway there.', 'Last one. Want to share?', 'Have a break, have a KitKat. Sharing is mandatory.'];
let broken = 0;
const bar = document.getElementById('bar');
const note = document.getElementById('kitnote');
const reset = document.getElementById('reset');
function drawBar() {
  bar.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    const b = document.createElement('button');
    b.type = 'button';
    const gone = i < broken;
    b.className = 'bf-finger' + (gone ? ' is-gone' : '');
    b.disabled = gone || i !== broken;
    b.setAttribute('aria-label', gone ? 'Finger eaten' : 'Break off a finger');
    b.innerHTML = '<span></span><span></span><span></span>';
    b.addEventListener('click', () => { broken = i + 1; drawBar(); });
    bar.appendChild(b);
  }
  note.textContent = lines[broken];
  reset.hidden = broken === 0;
}
reset.addEventListener('click', () => { broken = 0; drawBar(); });
drawBar();

let count = 0;
const bursts = document.getElementById('bursts');
const hugnote = document.getElementById('hugnote');
document.getElementById('hug').addEventListener('click', () => {
  const made = [];
  for (let i = 0; i < 7; i++) {
    const s = document.createElement('span');
    s.textContent = ['♥', '♡', '✦', '🍫'][i % 4];
    s.style.setProperty('--x', (Math.random() - 0.5) * 220 + 'px');
    s.style.setProperty('--y', -40 - Math.random() * 120 + 'px');
    bursts.appendChild(s);
    made.push(s);
  }
  count++;
  setTimeout(() => made.forEach((m) => m.remove()), 1400);
  hugnote.textContent = count < 5 ? 'Sent. Squeezing you tight.' : 'Okay that is a lot of hugs. Do not stop.';
});

const els = document.querySelectorAll('.bf-reveal');
if (!('IntersectionObserver' in window)) els.forEach((e) => e.classList.add('is-in'));
else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { threshold: 0.15 });
  els.forEach((e) => io.observe(e));
}
