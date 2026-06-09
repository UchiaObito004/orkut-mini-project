const friends = [
  { name: "Priya Kapoor", initials: "PK", color: "#e91e8c", city: "Delhi", mutual: 12, online: true },
  { name: "Amit Joshi", initials: "AJ", color: "#009688", city: "Pune", mutual: 8, online: false },
  { name: "Neha Singh", initials: "NS", color: "#9c27b0", city: "Bangalore", mutual: 15, online: true },
  { name: "Rohan Mehta", initials: "RM", color: "#ff5722", city: "Chennai", mutual: 5, online: false },
  { name: "Anjali Verma", initials: "AV", color: "#3f51b5", city: "Hyderabad", mutual: 20, online: true },
  { name: "Karan Batra", initials: "KB", color: "#795548", city: "Kolkata", mutual: 3, online: false },
];

let scraps = [
  { from: "Priya Kapoor", color: "#e91e8c", initials: "PK", text: "Hey Rahul! Long time no chat! How's Mumbai treating you? 😄", time: "2 hours ago" },
  { from: "Amit Joshi", color: "#009688", initials: "AJ", text: "Bhai check out this new community — cricket lovers India! 🏏", time: "Yesterday" },
  { from: "Neha Singh", color: "#9c27b0", initials: "NS", text: "Happy birthday in advance!! Hope you have an amazing day! 🎂🎉", time: "2 days ago" },
];

const communities = [
  { name: "Cricket Lovers India", icon: "🏏", members: "1.2M", bg: "#e8f5e9", joined: true },
  { name: "Bollywood Fan Club", icon: "🎬", members: "890K", bg: "#fce4ec", joined: true },
  { name: "IIT Aspirants", icon: "📚", members: "234K", bg: "#e3f2fd", joined: false },
  { name: "Mumbai Local Train", icon: "🚂", members: "567K", bg: "#fff8e1", joined: true },
  { name: "Chai Lovers ☕", icon: "☕", members: "445K", bg: "#efebe9", joined: false },
  { name: "90s Kids Nostalgia", icon: "📺", members: "781K", bg: "#f3e5f5", joined: true },
];

const updates = [
  { color: "#e91e8c", initials: "PK", text: "<strong>Priya Kapoor</strong> updated her profile photo", time: "1h ago" },
  { color: "#009688", initials: "AJ", text: "<strong>Amit Joshi</strong> joined <em>Cricket Lovers India</em>", time: "3h ago" },
  { color: "#9c27b0", initials: "NS", text: "<strong>Neha Singh</strong> wrote in <em>Bollywood Fan Club</em>", time: "5h ago" },
  { color: "#ff5722", initials: "RM", text: "<strong>Rohan Mehta</strong> added <strong>Karan Batra</strong> as friend", time: "1d ago" },
];

const testimonials = [
  { from: "Priya Kapoor", color: "#e91e8c", text: "Rahul is one of the most genuine people I know. Always there when you need him!", stars: 5 },
  { from: "Amit Joshi", color: "#009688", text: "Great guy, very trustworthy and fun to hang around with. Orkut's best!", stars: 5 },
  { from: "Neha Singh", color: "#9c27b0", text: "Knew him since college. Smart, funny, and absolutely cool. 10/10!", stars: 5 },
];

const friendRequests = [
  { name: "Sanjay Gupta", initials: "SG", color: "#607d8b" },
  { name: "Divya Rao", initials: "DR", color: "#ff9800" },
  { name: "Vikram Das", initials: "VD", color: "#4caf50" },
];

function renderScraps() {
  document.getElementById('scraps-container').innerHTML = scraps.map(s => `
    <div class="scrap-item">
      <div class="friend-avatar" style="background:${s.color};width:30px;height:30px;font-size:11px;">${s.initials}</div>
      <div class="scrap-bubble">
        <div class="scrap-from" onclick="toast('Visiting ${s.from}\\'s profile...')">${s.from}</div>
        <div class="scrap-text">${s.text}</div>
        <div class="scrap-time">${s.time}</div>
      </div>
    </div>
  `).join('');
}

function postScrap() {
  const t = document.getElementById('scrap-text').value.trim();
  if (!t) return;
  scraps.unshift({ from: "Rahul Sharma", color: "#007bc0", initials: "RS", text: t, time: "just now" });
  document.getElementById('scrap-text').value = '';
  renderScraps();
  toast('Scrap posted!');
}

function renderSidebar() {
  document.getElementById('friend-list-sidebar').innerHTML = friends.slice(0, 4).map(f => `
    <div class="friend-item" onclick="toast('Visiting ${f.name}\\'s profile...')">
      <div class="friend-avatar" style="background:${f.color};width:28px;height:28px;">${f.initials}</div>
      <div class="friend-info">
        <div class="fname">${f.name}</div>
        <div class="fmutual">${f.mutual} mutual friends</div>
      </div>
      ${f.online ? '<div class="online-dot"></div>' : ''}
    </div>
  `).join('');

  document.getElementById('communities-sidebar').innerHTML = communities.filter(c => c.joined).slice(0, 4).map(c => `
    <div class="community-item" onclick="showPage('communities')">
      <div class="community-icon" style="background:${c.bg};">${c.icon}</div>
      <div>
        <div class="community-name">${c.name}</div>
        <div class="community-members">${c.members} members</div>
      </div>
    </div>
  `).join('');
}

function renderFriendRequests() {
  document.getElementById('friend-requests').innerHTML = friendRequests.map(r => `
    <div class="req-item" id="req-${r.initials}">
      <div class="friend-avatar" style="background:${r.color};width:28px;height:28px;font-size:10px;">${r.initials}</div>
      <div style="flex:1;font-size:12px;font-weight:500;color:#003d7a;">${r.name}</div>
      <button class="accept-btn" onclick="acceptFriend('${r.name}','${r.initials}')">✓</button>
    </div>
  `).join('');
}

function acceptFriend(name, initials) {
  const el = document.getElementById('req-' + initials);
  if (el) { el.style.opacity = '0.4'; el.querySelector('button').textContent = 'added!'; el.querySelector('button').disabled = true; }
  toast(name + ' added as friend!');
}

function renderFriendsGrid() {
  document.getElementById('friends-grid').innerHTML = friends.map(f => `
    <div class="friend-card" onclick="toast('Visiting ${f.name}\\'s scrapbook!')">
      <div class="fa" style="background:${f.color};">${f.initials}</div>
      <div class="fn">${f.name}</div>
      <div class="fs">${f.city} · ${f.mutual} mutual</div>
      <div style="display:flex;align-items:center;gap:4px;justify-content:center;margin-top:4px;">
        ${f.online ? '<div class="online-dot" style="margin:0;"></div><span style="font-size:10px;color:#4caf50;">online</span>' : '<span style="font-size:10px;color:#aaa;">offline</span>'}
      </div>
    </div>
  `).join('');
}

function renderCommunities() {
  document.getElementById('communities-grid').innerHTML = communities.map((c, i) => `
    <div class="comm-card">
      <div class="comm-icon-big" style="background:${c.bg};">${c.icon}</div>
      <div class="comm-info">
        <div class="cn">${c.name}</div>
        <div class="cd">Online community for passionate fans</div>
        <div class="cm">${c.members} members</div>
      </div>
      <button class="join-btn" id="join-${i}" style="${c.joined ? 'background:#9e9e9e;' : ''}" onclick="toggleJoin(${i},'${c.name}')">${c.joined ? 'joined' : 'join'}</button>
    </div>
  `).join('');
}

function toggleJoin(i, name) {
  communities[i].joined = !communities[i].joined;
  renderCommunities();
  toast(communities[i].joined ? 'Joined ' + name + '!' : 'Left ' + name);
}

function renderUpdates() {
  document.getElementById('updates-list').innerHTML = updates.map(u => `
    <div class="update-item">
      <div class="update-avatar" style="background:${u.color};">${u.initials}</div>
      <div>
        <div class="update-text">${u.text}</div>
        <div class="update-time">${u.time}</div>
      </div>
    </div>
  `).join('');
}

function renderTestimonials() {
  document.getElementById('testimonials-list').innerHTML = testimonials.map(t => `
    <div class="testimonial-item">
      <div class="test-from">${t.from}</div>
      <div class="test-text">"${t.text}"</div>
      <div class="test-stars">${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)}</div>
    </div>
  `).join('');
}

function showPage(page) {
  document.querySelectorAll('.page-home,.page-friends,.page-communities,.page-profile').forEach(el => el.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-links button').forEach(b => b.classList.remove('active'));
  document.getElementById('nav-' + page).classList.add('active');
}

function doSearch() {
  const v = document.getElementById('search-input').value.trim();
  if (v) toast('Searching for "' + v + '"...');
}

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

// Init
renderScraps();
renderSidebar();
renderFriendRequests();
renderFriendsGrid();
renderCommunities();
renderUpdates();
renderTestimonials();
