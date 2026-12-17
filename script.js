const GA_ID = 'G-KPKPS3RHJZ';

if (GA_ID !== 'G-XXXXXXXXXX' && /^G-[A-Z0-9]+$/.test(GA_ID)) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };

  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.append(s);

  gtag('js', new Date());
  gtag('config', GA_ID);
}

const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');

menu.onclick = () => {
  menu.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
};

document.querySelectorAll('[data-filter]').forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll('[data-filter]').forEach((x) => {
      x.setAttribute('aria-pressed', String(x === b));
    });
    document.querySelectorAll('[data-category]').forEach((x) => {
      x.hidden = b.dataset.filter !== 'Semua' && x.dataset.category !== b.dataset.filter;
    });
  };
});

const dialog = document.querySelector('#lightbox');

document.querySelectorAll('.zoom').forEach((b) => {
  b.onclick = () => {
    dialog.querySelector('img').src = b.dataset.image;
    dialog.querySelector('img').alt = b.dataset.title;
    dialog.querySelector('p').textContent = b.dataset.title + ' — ilustrasi';
    dialog.showModal();
  };
});

document.querySelector('#close')?.addEventListener('click', () => {
  dialog.close();
});

document.querySelector('#contact')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  location.href =
    'mailto:ftkom@uncp.ac.id?subject=' +
    encodeURIComponent(f.get('subjek')) +
    '&body=' +
    encodeURIComponent(
      'Nama: ' + f.get('nama') + '\nEmail: ' + f.get('email') + '\n\n' + f.get('pesan')
    );
});

document.querySelector('#share').onclick = async () => {
  const s = document.querySelector('#status');
  if (location.protocol === 'file:') {
    s.textContent = 'Publikasikan dahulu.';
    return;
  }
  try {
    if (navigator.share) {
      await navigator.share({ title: document.title, url: location.href });
    } else {
      await navigator.clipboard.writeText(location.href);
      s.textContent = 'Tautan disalin.';
    }
  } catch (e) {
    s.textContent = 'Salin alamat dari browser.';
  }
};
