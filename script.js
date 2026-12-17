
/* ==========================================
   PMB FTKOM UNCP
   Script JavaScript Final
   ========================================== */

// GOOGLE ANALYTICS 4
const GA_ID = 'G-KPKPS3RHJZ';

const debugMode =
  new URLSearchParams(location.search).get('ga_debug') === '1';

if (['http:', 'https:'].includes(location.protocol)) {
  window.dataLayer = window.dataLayer || [];

  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };

  window.gtag('js', new Date());

  window.gtag(
    'config',
    GA_ID,
    debugMode ? { debug_mode: true } : {}
  );

  const tag = document.createElement('script');

  tag.async = true;
  tag.src =
    'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;

  tag.onerror = () => {
    console.warn(
      'Google Analytics gagal dimuat. Periksa jaringan atau pemblokir.'
    );
  };

  document.head.appendChild(tag);
}

// INISIALISASI FITUR WEBSITE
function initWebsite() {

  // NAVIGASI MOBILE
  const menu = document.querySelector('#menu');
  const nav = document.querySelector('#nav');

  if (menu && nav) {
    menu.addEventListener('click', () => {
      menu.setAttribute(
        'aria-expanded',
        String(nav.classList.toggle('open'))
      );
    });
  }

  // FILTER GALERI
  const filters = document.querySelectorAll('[data-filter]');

  filters.forEach((b) => {
    b.addEventListener('click', () => {

      filters.forEach((x) => {
        x.setAttribute(
          'aria-pressed',
          String(x === b)
        );
      });

      document.querySelectorAll('[data-category]')
        .forEach((x) => {
          x.hidden =
            b.dataset.filter !== 'Semua' &&
            x.dataset.category !== b.dataset.filter;
        });
    });
  });

  // PEMBESARAN FOTO GALERI
  const dialog = document.querySelector('#lightbox');

  if (dialog && typeof dialog.showModal === 'function') {

    const img = dialog.querySelector('img');
    const caption = dialog.querySelector('p');

    document.querySelectorAll('.zoom').forEach((b) => {

      b.addEventListener('click', () => {

        if (!img || !b.dataset.image) return;

        img.src = b.dataset.image;
        img.alt = b.dataset.title || 'Foto galeri';

        if (caption) {
          caption.textContent =
            b.dataset.title || 'Foto galeri';
        }

        if (!dialog.open) {
          dialog.showModal();
        }

      });
    });

    document.querySelector('#close')
      ?.addEventListener('click', () => {
        if (dialog.open) {
          dialog.close();
        }
      });
  }

  // FORMULIR KONTAK
  document.querySelector('#contact')
    ?.addEventListener('submit', (e) => {

      e.preventDefault();

      const f = new FormData(e.currentTarget);

      const subject =
        String(f.get('subjek') || 'Pertanyaan PMB');

      const body =
        'Nama: ' + (f.get('nama') || '') +
        '\nEmail: ' + (f.get('email') || '') +
        '\n\n' + (f.get('pesan') || '');

      location.href =
        'mailto:ftkom@uncp.ac.id?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body);

    });

  // TOMBOL BERBAGI WEBSITE
  document.querySelector('#share')
    ?.addEventListener('click', async () => {

      const status = document.querySelector('#status');

      const notify = (message) => {
        if (status) {
          status.textContent = message;
        } else {
          alert(message);
        }
      };

      if (location.protocol === 'file:') {
        notify('Publikasikan dahulu.');
        return;
      }

      const url = new URL(location.href);

      url.searchParams.delete('ga_debug');
      url.searchParams.delete('gtm_debug');

      try {

        if (navigator.share) {

          await navigator.share({
            title: document.title,
            url: url.href
          });

        } else if (navigator.clipboard?.writeText) {

          await navigator.clipboard.writeText(url.href);

          notify('Tautan berhasil disalin.');

        } else {

          notify('Salin alamat dari browser.');

        }

      } catch (e) {

        if (e.name !== 'AbortError') {
          notify('Salin alamat dari browser.');
        }

      }

    });
}

// JALANKAN SETELAH HTML SIAP
if (document.readyState === 'loading') {

  document.addEventListener(
    'DOMContentLoaded',
    initWebsite,
    { once: true }
  );

} else {

  initWebsite();

}
