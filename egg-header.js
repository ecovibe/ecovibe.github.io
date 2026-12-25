(function () {
  if (!document.querySelector('link[rel="icon"]')) {
    const icon = document.createElement('link');
    icon.rel = 'icon';
    icon.type = 'image/svg+xml';
    icon.href = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23111827'/%3E%3Ctext x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='Arial,sans-serif' font-size='22' font-weight='bold'%3EEGG%3C/text%3E%3C/svg%3E";
    document.head.appendChild(icon);
  }

  const style = document.createElement('style');
  style.textContent = `
    .egg-header{background:#111827;color:#fff;padding:12px 16px;font-family:Arial,sans-serif;position:sticky;top:0;z-index:9999;}
    .egg-inner{max-width:720px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;gap:12px;}
    .egg-brand{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-weight:bold;font-size:1rem;}
    .egg-badge{width:30px;height:30px;border-radius:7px;background:#16a34a;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:0.72rem;font-weight:bold;}
    .egg-btn{background:#1f2937;color:#fff;border:1px solid #374151;border-radius:6px;padding:7px 12px;font-size:0.88rem;font-weight:bold;cursor:pointer;}
    .egg-drawer{display:none;max-width:720px;margin:10px auto 0;background:#1f2937;border:1px solid #374151;border-radius:8px;padding:12px;}
    .egg-drawer.open{display:block;}
    .egg-list{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px;}
    .egg-link{display:block;color:#f3f4f6;text-decoration:none;padding:8px 10px;border-radius:6px;font-size:0.92rem;}
    .egg-link:hover{background:#374151;}
    .egg-blog{display:inline-block;background:#16a34a;color:#fff;text-decoration:none;font-weight:bold;padding:9px 14px;border-radius:6px;text-align:center;font-size:0.92rem;}
    .egg-contacts{margin-top:10px;padding-top:10px;border-top:1px solid #374151;font-size:0.84rem;color:#d1d5db;}
    .egg-contacts a{color:#93c5fd;text-decoration:none;}
  `;
  document.head.appendChild(style);

  const header = document.createElement('header');
  header.className = 'egg-header';
  header.innerHTML = `
    <div class="egg-inner">
      <a class="egg-brand" href="https://ecovibe.github.io/">
        <span class="egg-badge">EGG</span>
        <span>Eco Gain Group (EGG)</span>
      </a>
      <button class="egg-btn" id="egg-menu-toggle" type="button">Menu</button>
    </div>
    <nav class="egg-drawer" id="egg-menu-drawer">
      <ul class="egg-list">
        <li><a class="egg-link" href="https://ecovibe.github.io/">Home</a></li>
        <li><a class="egg-link" href="https://ecovibe.github.io/Maps/">Maps</a></li>
        <li><a class="egg-link" href="https://ecovibe.github.io/Market/">Market</a></li>
        <li><a class="egg-link" href="https://ecovibe.github.io/Entertainment/">Entertainment</a></li>
        <li><a class="egg-link" href="https://ecovibe.github.io/Fashion/">Fashion</a></li>
        <li><a class="egg-link" href="https://ecovibe.github.io/News/">News</a></li>
        <li><a class="egg-blog" href="https://wizzco.blogspot.com" target="_blank" rel="noopener">Blog</a></li>
      </ul>
      <div class="egg-contacts">
        <strong>Contacts:</strong> <a href="mailto:ecogainrep@gmail.com">ecogainrep@gmail.com</a>
      </div>
    </nav>
  `;

  document.body.prepend(header);
  document.getElementById('egg-menu-toggle').addEventListener('click', () => {
    document.getElementById('egg-menu-drawer').classList.toggle('open');
  });
})();

