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
    .egg-brand-text{display:flex;flex-direction:column;line-height:1.2;}
    .egg-tagline{font-size:0.72rem;font-weight:normal;color:#9ca3af;margin-top:2px;}
    .egg-badge{width:30px;height:30px;border-radius:7px;background:#16a34a;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:0.72rem;font-weight:bold;flex-shrink:0;}
    .egg-btn{background:#1f2937;color:#fff;border:1px solid #374151;border-radius:6px;padding:7px 12px;font-size:0.88rem;font-weight:bold;cursor:pointer;}
    .egg-drawer{display:none;max-width:720px;margin:10px auto 0;background:#1f2937;border:1px solid #374151;border-radius:8px;padding:12px;}
    .egg-drawer.open{display:block;}
    .egg-user{display:none;padding:8px 10px;margin-bottom:8px;border-radius:6px;background:#111827;border:1px solid #374151;}
    .egg-user-name{font-weight:bold;font-size:0.92rem;color:#fff;}
    .egg-user-email{font-size:0.8rem;color:#9ca3af;margin-top:2px;word-break:break-word;}
    .egg-list{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px;}
    .egg-link{display:block;color:#f3f4f6;text-decoration:none;padding:8px 10px;border-radius:6px;font-size:0.92rem;}
    .egg-link:hover{background:#374151;}
    .egg-upload{display:inline-block;background:#0056b3;color:#fff;text-decoration:none;font-weight:bold;padding:9px 14px;border-radius:6px;text-align:center;font-size:0.92rem;}
    .egg-blog{display:inline-block;background:#16a34a;color:#fff;text-decoration:none;font-weight:bold;padding:9px 14px;border-radius:6px;text-align:center;font-size:0.92rem;}
    .egg-contacts{margin-top:10px;padding-top:10px;border-top:1px solid #374151;font-size:0.84rem;color:#d1d5db;}
    .egg-contacts a{color:#93c5fd;text-decoration:none;}
    .egg-footer{background:#111827;color:#d1d5db;padding:18px 16px;margin-top:32px;font-family:Arial,sans-serif;font-size:0.86rem;}
    .egg-footer-inner{max-width:720px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;}
    .egg-footer-links{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;}
    .egg-footer-links a{color:#f3f4f6;text-decoration:none;font-weight:bold;}
    .egg-footer-links a:hover{text-decoration:underline;color:#93c5fd;}
    .egg-net-status{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:0.78rem;font-weight:bold;background:#1f2937;border:1px solid #374151;}
    .egg-net-dot{width:8px;height:8px;border-radius:50%;display:inline-block;}
    .egg-net-online .egg-net-dot{background:#16a34a;}
    .egg-net-offline .egg-net-dot{background:#dc3545;}
    .egg-footer-copy{font-size:0.78rem;color:#9ca3af;}
  `;
  document.head.appendChild(style);

  const path = window.location.pathname;
  const inUploadDir = /\/(Entertainment|Fashion|News)(?:\/|$)/i.test(path);
  const uploadHref = inUploadDir ? '#composer-card' : 'https://ecovibe.github.io/Entertainment/#composer-card';

  if (!document.querySelector('.egg-header')) {
    const header = document.createElement('header');
    header.className = 'egg-header';
    header.innerHTML = `
      <div class="egg-inner">
        <a class="egg-brand" href="https://ecovibe.github.io/">
          <span class="egg-badge">EGG</span>
          <span class="egg-brand-text">
            <span>Eco Gain Group (EGG)</span>
            <span class="egg-tagline">Pioneering for an eco-friendly lifestyle</span>
          </span>
        </a>
        <button class="egg-btn" id="egg-menu-toggle" type="button">Menu</button>
      </div>
      <nav class="egg-drawer" id="egg-menu-drawer">
        <div class="egg-user" id="egg-menu-user">
          <div class="egg-user-name" id="egg-menu-name"></div>
          <div class="egg-user-email" id="egg-menu-email"></div>
        </div>
        <ul class="egg-list">
          <li><a class="egg-link" href="https://ecovibe.github.io/">Home</a></li>
          <li><a class="egg-link" href="https://ecovibe.github.io/Maps/">Maps</a></li>
          <li><a class="egg-link" href="https://ecovibe.github.io/Market/">Market</a></li>
          <li><a class="egg-link" href="https://ecovibe.github.io/Entertainment/">Entertainment</a></li>
          <li><a class="egg-link" href="https://ecovibe.github.io/Fashion/">Fashion</a></li>
          <li><a class="egg-link" href="https://ecovibe.github.io/News/">News</a></li>
          <li><a class="egg-upload" id="egg-menu-upload" href="${uploadHref}">Upload</a></li>
          <li><a class="egg-blog" href="https://wizzco.blogspot.com" target="_blank" rel="noopener">Blog</a></li>
        </ul>
        <div class="egg-contacts">
          <strong>Contacts:</strong> <a href="mailto:ecogainrep@gmail.com">ecogainrep@gmail.com</a>
        </div>
      </nav>
    `;
    document.body.prepend(header);
    const drawer = document.getElementById('egg-menu-drawer');
    document.getElementById('egg-menu-toggle').addEventListener('click', () => drawer.classList.toggle('open'));
    const menuUpload = document.getElementById('egg-menu-upload');
    if (inUploadDir && menuUpload) {
      menuUpload.addEventListener('click', () => drawer.classList.remove('open'));
    }
  }

  function updateNetwork() {
    const badge = document.getElementById('egg-net-status');
    const label = document.getElementById('egg-net-label');
    if (!badge || !label) return;
    const online = navigator.onLine;
    badge.classList.toggle('egg-net-online', online);
    badge.classList.toggle('egg-net-offline', !online);
    label.textContent = online ? 'Online' : 'Offline';
  }

  function mountFooter() {
    if (document.querySelector('.egg-footer, .site-footer')) {
      updateNetwork();
      return;
    }
    const footer = document.createElement('footer');
    footer.className = 'egg-footer';
    footer.innerHTML = `
      <div class="egg-footer-inner">
        <div class="egg-footer-links">
          <a href="https://ecovibe.github.io/">Home</a>
          <a href="https://ecovibe.github.io/Maps/">Maps</a>
          <a href="https://ecovibe.github.io/Market/">Market</a>
          <a href="https://ecovibe.github.io/Entertainment/">Entertainment</a>
          <a href="https://ecovibe.github.io/Fashion/">Fashion</a>
          <a href="https://ecovibe.github.io/News/">News</a>
          <a href="${uploadHref}">Upload</a>
          <a href="https://wizzco.blogspot.com" target="_blank" rel="noopener">Blog</a>
        </div>
        <div>Contacts: <a href="mailto:ecogainrep@gmail.com" style="color:#93c5fd;text-decoration:none;">ecogainrep@gmail.com</a></div>
        <div class="egg-net-status" id="egg-net-status"><span class="egg-net-dot"></span><span id="egg-net-label">Checking...</span></div>
        <div class="egg-footer-copy">&copy; 2026 Eco Gain Group (EGG). All rights reserved.</div>
      </div>
    `;
    document.body.appendChild(footer);
    updateNetwork();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountFooter);
  } else {
    mountFooter();
  }
  window.addEventListener('online', updateNetwork);
  window.addEventListener('offline', updateNetwork);

  window.eggSetUser = function (fullName, email) {
    const box = document.getElementById('egg-menu-user');
    const nameEl = document.getElementById('egg-menu-name');
    const emailEl = document.getElementById('egg-menu-email');
    if (!box || !nameEl || !emailEl) return;
    if (!fullName && !email) {
      box.style.display = 'none';
      nameEl.textContent = '';
      emailEl.textContent = '';
      return;
    }
    nameEl.textContent = fullName || email;
    emailEl.textContent = email || '';
    box.style.display = 'block';
  };
})();

