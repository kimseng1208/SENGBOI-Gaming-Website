// Mobile Hamburger Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuOpenIcon = document.getElementById('menuOpenIcon');
const menuCloseIcon = document.getElementById('menuCloseIcon');
let menuOpen = false;

function toggleMenu(state) {
  menuOpen = typeof state === 'boolean' ? state : !menuOpen;
  mobileMenuBtn.setAttribute('aria-expanded', menuOpen);
  mobileMenu.style.maxHeight = menuOpen ? mobileMenu.scrollHeight + 'px' : '0px';
  mobileMenu.style.opacity = menuOpen ? '1' : '0';
  menuOpenIcon.classList.toggle('hidden', menuOpen);
  menuCloseIcon.classList.toggle('hidden', !menuOpen);
}

mobileMenuBtn.addEventListener('click', () => toggleMenu());
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

// Bottom Mobile Dock Scroll-Spy
const sections = document.querySelectorAll('section[id]');
const dockLinks = document.querySelectorAll('.dock-link');
window.addEventListener('scroll', () => {
  let current = 'home';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 180) current = sec.id;
  });
  dockLinks.forEach(link => {
    const isActive = link.getAttribute('href') === '#' + current;
    link.classList.toggle('text-amber-400', isActive);
    link.classList.toggle('text-zinc-400', !isActive);
  });
});

// Gameplay Video Showcase Data
const clips = [
  {
    title: "Impossible Obby Tower Rage & Victory!",
    category: "roblox",
    tag: "Roblox Obby",
    duration: "12:45",
    badge: "POPULAR",
    gradient: "from-amber-500/30 via-zinc-900 to-red-600/30",
    desc: "Surviving the hardest laser jumps and celebrating with the lobby dance transition at the summit."
  },
  {
    title: "1v4 Final Zone Clutch Montage",
    category: "action",
    tag: "Action & FPS",
    duration: "08:20",
    badge: "HIGHLIGHT",
    gradient: "from-red-600/35 via-zinc-900 to-amber-500/25",
    desc: "Zero-shield comeback in the final circle with slow-motion snipes and squad reactions."
  },
  {
    title: "Funniest Fail Moments Compilation #7",
    category: "funny",
    tag: "Funny Moments",
    duration: "10:14",
    badge: "GOOD VIBES",
    gradient: "from-emerald-500/25 via-zinc-900 to-amber-500/30",
    desc: "Unexpected physics glitches, last-second traps, and nonstop laughs with friends."
  },
  {
    title: "Speedrunning Custom Obstacle Maps",
    category: "roblox",
    tag: "Roblox Obby",
    duration: "09:50",
    badge: "SPEEDRUN",
    gradient: "from-orange-500/30 via-zinc-900 to-yellow-500/20",
    desc: "Testing viewer-submitted parkour stages and beating the leaderboard record."
  },
  {
    title: "Ranked Arena Road to Master",
    category: "action",
    tag: "Action & FPS",
    duration: "15:02",
    badge: "RANKED",
    gradient: "from-amber-600/30 via-zinc-900 to-red-800/30",
    desc: "Full ranked match breakdown with aggressive pushes and tactical team plays."
  },
  {
    title: "Multiplayer Dance Battle Lobby",
    category: "funny",
    tag: "Funny Moments",
    duration: "07:38",
    badge: "COMMUNITY",
    gradient: "from-yellow-500/25 via-zinc-900 to-orange-600/30",
    desc: "Synchronized emote transitions and hilarious mini-game showdowns with subscribers."
  }
];

const videosGrid = document.getElementById('videosGrid');

function renderClips(filter = 'all') {
  const list = filter === 'all' ? clips : clips.filter(c => c.category === filter);
  videosGrid.innerHTML = list.map(c => `
    <a href="https://www.youtube.com/@SengBoi" target="_blank" rel="noopener noreferrer" class="cyber-card rounded-2xl overflow-hidden flex flex-col text-center group">
      <div class="h-40 bg-gradient-to-br ${c.gradient} border-b border-amber-500/20 relative flex items-center justify-center">
        <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500 text-zinc-950">${c.badge}</span>
        <span class="absolute bottom-3 right-3 px-2 py-0.5 rounded text-[11px] font-mono bg-black/80 text-zinc-200">${c.duration}</span>
        <div class="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition">
          <svg class="w-5 h-5 fill-current ml-0.5" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        </div>
      </div>
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span class="text-[11px] font-mono uppercase tracking-wider text-amber-400">${c.tag}</span>
          <h3 class="font-display text-lg font-bold text-white mt-1 mb-2 group-hover:text-amber-400 transition">${c.title}</h3>
          <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">${c.desc}</p>
        </div>
      </div>
    </a>
  `).join('');
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.remove('bg-amber-500', 'text-zinc-950');
      b.classList.add('bg-zinc-900', 'text-zinc-300');
    });
    btn.classList.remove('bg-zinc-900', 'text-zinc-300');
    btn.classList.add('bg-amber-500', 'text-zinc-950');
    renderClips(btn.dataset.filter);
  });
});

renderClips();

// Channel Stats Customizer (localStorage)
const defaultStats = {
  name: "SENGBOI",
  views: "10K+",
  subs: "100+",
  videos: "50+",
  tagline: "Action-packed gameplay, funny clutch moments, Roblox obby challenges, and daily gaming entertainment. Join the squad and level up the vibe!"
};

function loadStats() {
  const saved = JSON.parse(localStorage.getItem('sengboi_gamer_stats')) || defaultStats;
  document.getElementById('displayChannelName').textContent = saved.name;
  document.getElementById('footerChannelName').textContent = saved.name;
  document.getElementById('statViews').textContent = saved.views;
  document.getElementById('statSubs').textContent = saved.subs;
  document.getElementById('statVideos').textContent = saved.videos;
  document.getElementById('displayTagline').textContent = saved.tagline;

  document.getElementById('inputChannelName').value = saved.name;
  document.getElementById('inputViews').value = saved.views;
  document.getElementById('inputSubs').value = saved.subs;
  document.getElementById('inputVideos').value = saved.videos;
  document.getElementById('inputTagline').value = saved.tagline;
}

const editModal = document.getElementById('editStatsModal');
document.getElementById('editChannelBtn').addEventListener('click', () => editModal.classList.remove('hidden'));
document.getElementById('closeStatsModalBtn').addEventListener('click', () => editModal.classList.add('hidden'));

document.getElementById('statsForm').addEventListener('submit', (e) => {
  e.preventDefault();
  localStorage.setItem('sengboi_gamer_stats', JSON.stringify({
    name: document.getElementById('inputChannelName').value.trim() || defaultStats.name,
    views: document.getElementById('inputViews').value.trim() || defaultStats.views,
    subs: document.getElementById('inputSubs').value.trim() || defaultStats.subs,
    videos: document.getElementById('inputVideos').value.trim() || defaultStats.videos,
    tagline: document.getElementById('inputTagline').value.trim() || defaultStats.tagline
  }));
  loadStats();
  editModal.classList.add('hidden');
});

document.getElementById('resetStatsBtn').addEventListener('click', () => {
  localStorage.removeItem('sengboi_gamer_stats');
  loadStats();
  editModal.classList.add('hidden');
});

// Collab Form
document.getElementById('collabForm').addEventListener('submit', (e) => {
  e.preventDefault();
  e.target.reset();
  const msg = document.getElementById('collabSuccess');
  msg.classList.remove('hidden');
  setTimeout(() => msg.classList.add('hidden'), 4000);
});

loadStats();