const articles = [
  { author: "Shashwat Dev", init: "S", color: "#1a8917", title: "Why Every Frontend Dev Should Learn React", sub: "React has dominated frontend for a decade. Here's why it still makes sense to invest your time in it.", tag: "React", date: "Jun 10", time: "6 min", claps: 248, comments: 14, icon: "⚛️" },
  { author: "Priya Sharma", init: "P", color: "#d93025", title: "JavaScript Async/Await: You're Using It Wrong", sub: "Most tutorials teach async/await in a way that creates confusion. Let's clear the myths once and for all.", tag: "JavaScript", date: "Jun 9", time: "8 min", claps: 512, comments: 32, icon: "📜" },
  { author: "Rahul Mehta", init: "R", color: "#4285f4", title: "CSS Tricks Senior Devs Use Every Day", sub: "After 5 years of building UIs, these CSS techniques saved me hours of debugging every single week.", tag: "CSS", date: "Jun 8", time: "5 min", claps: 389, comments: 21, icon: "🎨" },
  { author: "Ananya Gupta", init: "A", color: "#f4a01a", title: "How I Got My First Tech Job With No Experience", sub: "Six months ago I had zero experience. Today I'm a junior dev at a product company. Here's what I did.", tag: "Career", date: "Jun 7", time: "10 min", claps: 1024, comments: 87, icon: "💼" },
  { author: "Vikram Singh", init: "V", color: "#9c27b0", title: "AI Is Not Taking Your Job — Bad Devs Are", sub: "The real threat is the developer who uses AI 10x better than you. Here's how to not be left behind.", tag: "AI", date: "Jun 6", time: "7 min", claps: 2300, comments: 145, icon: "🤖" },
];

const picks = [
  { author: "Dan Abramov", title: "React Server Components Explained Simply", date: "Jun 11" },
  { author: "Kent C. Dodds", title: "Why I Stopped Using useEffect for Data Fetching", date: "Jun 10" },
  { author: "Sarah Drasner", title: "The Art of Writing Clean CSS at Scale", date: "Jun 9" },
];

const people = [
  { name: "Dan Abramov", bio: "React Core Team", init: "D", color: "#e91e63" },
  { name: "Addy Osmani", bio: "Engineering Manager, Google", init: "A", color: "#ff9800" },
  { name: "Traversy Media", bio: "Web Dev Tutorials", init: "T", color: "#2196f3" },
];

// Render Feed
const feed = document.getElementById('feed');
articles.forEach(a => {
  feed.innerHTML += `
    <div class="card">
      <div class="card-body">
        <div class="author-row">
          <div class="a-avatar" style="background:${a.color}">${a.init}</div>
          <span class="a-name">${a.author}</span>
        </div>
        <div class="card-title">${a.title}</div>
        <div class="card-sub">${a.sub}</div>
        <div class="card-meta">
          <span class="meta-tag">${a.tag}</span>
          <span>${a.date} · ${a.time} read</span>
          <div class="actions">
            <button class="act-btn" onclick="clap(this)">👏 <span>${a.claps}</span></button>
            <button class="act-btn">💬 ${a.comments}</button>
            <button class="act-btn">🔖</button>
          </div>
        </div>
      </div>
      <div class="thumb">${a.icon}</div>
    </div>`;
});

// Render Staff Picks
const sp = document.getElementById('staff-picks');
picks.forEach((p, i) => {
  sp.innerHTML += `
    <div class="pick">
      <div class="pick-num">0${i+1}</div>
      <div>
        <div class="pick-author">${p.author}</div>
        <div class="pick-title">${p.title}</div>
        <div class="pick-date">${p.date}</div>
      </div>
    </div>`;
});

// Render Who to Follow
const fl = document.getElementById('follow-list');
people.forEach(p => {
  fl.innerHTML += `
    <div class="follow-card">
      <div class="f-avatar" style="background:${p.color}">${p.init}</div>
      <div class="f-info">
        <div class="f-name">${p.name}</div>
        <div class="f-bio">${p.bio}</div>
      </div>
      <button class="follow-btn" onclick="toggleFollow(this)">Follow</button>
    </div>`;
});

// Tag switch
document.querySelectorAll('.tag').forEach(t => {
  t.addEventListener('click', () => {
    document.querySelectorAll('.tag').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
  });
});

// Clap toggle
function clap(btn) {
  const span = btn.querySelector('span');
  let n = parseInt(span.textContent);
  btn.dataset.clapped ? (span.textContent = n - 1, delete btn.dataset.clapped)
                      : (span.textContent = n + 1, btn.dataset.clapped = true);
}

// Follow toggle
function toggleFollow(btn) {
  btn.classList.toggle('following');
  btn.textContent = btn.classList.contains('following') ? 'Following' : 'Follow';
}