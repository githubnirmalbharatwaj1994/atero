document.addEventListener('DOMContentLoaded', () => {
  // Sticky header shadow
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });
  }

  // Mobile navigation toggle
  const toggle = document.querySelector('.mobile-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // Product detail gallery switcher
  const mainImg = document.getElementById('gallery-main-img');
  const thumbs = document.querySelectorAll('.gallery-thumb');
  if (mainImg && thumbs.length) {
    thumbs.forEach(btn => {
      btn.addEventListener('click', () => {
        const src = btn.getAttribute('data-src');
        const alt = btn.getAttribute('data-alt');
        if (src) {
          mainImg.src = src;
          if (alt) mainImg.alt = alt;
        }
        thumbs.forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  // Preselect enquiry type from URL query parameter
  const enquirySelect = document.getElementById('enquiry-type');
  if (enquirySelect) {
    const params = new URLSearchParams(window.location.search);
    const type = params.get('type');
    if (type) {
      for (const opt of enquirySelect.options) {
        if (opt.value.toLowerCase() === type.toLowerCase()) {
          opt.selected = true;
          break;
        }
      }
    }
  }

  // Contact form handling (WhatsApp prefill for static GitHub Pages hosting)
  const form = document.getElementById('atero-contact-form');
  const feedback = document.getElementById('form-feedback');
  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const company = document.getElementById('company').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const type = document.getElementById('enquiry-type').value;
      const message = document.getElementById('message').value.trim();

      const text = `Hello ATERO,%0A%0AName: ${encodeURIComponent(name)}%0ACompany: ${encodeURIComponent(company || 'N/A')}%0APhone: ${encodeURIComponent(phone)}%0AEnquiry Type: ${encodeURIComponent(type)}%0AMessage: ${encodeURIComponent(message)}`;
      const waUrl = `https://wa.me/918793145250?text=${text}`;

      feedback.style.display = 'block';
      feedback.innerHTML = `Thank you, <strong>${name}</strong>. Your enquiry summary is ready. <a href="${waUrl}" target="_blank" rel="noopener" style="color:var(--terracotta);font-weight:600;text-decoration:underline;">Send directly on WhatsApp (+91 87931 45250)</a> or call <a href="tel:+918793145250" style="color:var(--terracotta);font-weight:600;">8793145250</a>.`;
      form.reset();
    });
  }
});
