const $ = id => document.getElementById(id);

// right tree is a copy of the left one
const tree = document.querySelector('.tree').cloneNode(true);
tree.classList.replace('l', 'r');
document.body.insertBefore(tree, $('gift'));

// waving title
let n = 0;
$('title').setAttribute('aria-label', document.title);
$('title').innerHTML = document.title.split(' ').map(w =>
  `<span class="word">${[...w].map(c => `<span style="animation-delay:${n++ * .08}s">${c}</span>`).join('')}</span>`
).join(' ');

// your message
$('msg').textContent = 'Hiii swiepoooooo, una sa lahat at hindi sa huli sana hindi mo isend kahit kaninong tong link na to, this message is private and gusto ko po na ikaw lang makabasa, i really did my best to put some effort dito, ginawan ko yung iba but iba sa kanila, because i wanted you to know na ikaw una kong naging kaibigan sa lahat at una kong naging kaclose and most trusted person, i was really happy that i met someone like you na sana hindi mabago, hindi ko nga inexpect na magiging kaibigan kita until new year, but i really want to spend a day with you always, kahit ngayon na hindi na tayo madalas nag uusap. but i always treasure you as my friend, i was really really grateful and sana mag reach sayo tong message ko, keep this link so you can open it anytime when your bored. papercrafts sana gagwin ko for you because that my love language but youre too far po. so i guess okay na po sakin yung ganito, just keep this link ha?? save it, actually anyone can open it but i just want you lang po na ikaw nakakabasa, btw alam mo ba it was really fun playing with you? thankyouuuuuu for playing with me and being a friend of mine po, sana more years will come, so its me choco or ace lhine benitez will always be your friend:>> ';

// snow, stars and fireworks
const cv = $('sky'), c = cv.getContext('2d');
let W, H;
function resize(){ W = cv.width = innerWidth; H = cv.height = innerHeight; }
addEventListener('resize', resize); resize();

const rand = (a, b) => a + Math.random() * (b - a);
const stars = Array.from({length: 120}, () => ({x: Math.random(), y: Math.random() * .7, p: rand(0, 6)}));
const snow = Array.from({length: 200}, () => ({x: rand(0, W), y: rand(0, H), r: rand(1, 4), p: rand(0, 6)}));
let sparks = [];

function firework(x = rand(W * .1, W * .9), y = rand(H * .1, H * .45)){
  const hue = rand(0, 360);
  for (let i = 0; i < 70; i++){
    const a = rand(0, Math.PI * 2), s = rand(1, 5);
    sparks.push({x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, hue});
  }
}
setInterval(() => { if (!document.hidden) firework(); }, 1200);

function draw(t){
  c.clearRect(0, 0, W, H);
  c.fillStyle = '#fff';
  for (const s of stars){
    c.globalAlpha = .5 + .5 * Math.sin(t / 400 + s.p);
    c.fillRect(s.x * W + Math.sin(t / 3000 + s.p) * 6, s.y * H, 2, 2);
  }
  c.globalAlpha = .9;
  for (const f of snow){
    f.y += f.r * .5;
    f.x += Math.sin(t / 900 + f.p) * .7;
    if (f.y > H){ f.y = -5; f.x = rand(0, W); }
    c.beginPath(); c.arc(f.x, f.y, f.r, 0, 7); c.fill();
  }
  sparks = sparks.filter(p => p.life > 0);
  for (const p of sparks){
    p.x += p.vx; p.y += p.vy; p.vy += .04; p.life -= .014;
    c.globalAlpha = Math.max(p.life, 0);
    c.fillStyle = `hsl(${p.hue} 100% 70%)`;
    c.beginPath(); c.arc(p.x, p.y, 2.5, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);

// gift
$('gift').onclick = () => {
  $('gift').classList.add('open');
  for (let i = 0; i < 6; i++) setTimeout(firework, i * 200);
  setTimeout(() => $('card').showModal(), 700);
};
$('close').onclick = () => $('card').close();
$('card').onclose = () => $('gift').classList.remove('open');
