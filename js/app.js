/**
 * Zin Oo Portfolio — Minimal Interaction Script
 * Archive category filter, clipboard email copy, and Formspree submission.
 */

document.addEventListener('DOMContentLoaded', () => {
  /* --------------------------------------------------------------------------
     1. ARCHIVE CATEGORY FILTER
     -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const archiveRows = document.querySelectorAll('.archive-row');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter') || 'all';

      filterBtns.forEach((other) => {
        other.setAttribute('aria-pressed', String(other === btn));
      });

      archiveRows.forEach((row) => {
        const categories = (row.getAttribute('data-category') || '').split(/\s+/);
        const visible = selected === 'all' || categories.includes(selected);
        row.hidden = !visible;
      });
    });
  });

  /* --------------------------------------------------------------------------
     2. COPY EMAIL
     -------------------------------------------------------------------------- */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  const EMAIL_ADDRESS = 'zinoo.dev@gmail.com';
  let copyTimer = null;

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(EMAIL_ADDRESS);
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = EMAIL_ADDRESS;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }

        copyBtn.textContent = 'Copied';
        if (copyStatus) copyStatus.textContent = 'Email address copied to clipboard.';
        if (copyTimer) clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyBtn.textContent = 'Copy';
          if (copyStatus) copyStatus.textContent = '';
        }, 2000);
      } catch {
        copyBtn.textContent = EMAIL_ADDRESS;
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. CONTACT FORM (Formspree)
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formAlert = document.getElementById('form-alert');
  const FORMSPREE_URL = 'https://formspree.io/f/mkodlvog';
  let alertTimer = null;

  function showAlert(type, message) {
    if (!formAlert) return;
    if (alertTimer) clearTimeout(alertTimer);

    formAlert.className = `form-alert ${type}`;
    formAlert.textContent = '';
    formAlert.appendChild(document.createTextNode(message));
    formAlert.hidden = false;

    if (type === 'success') {
      alertTimer = setTimeout(() => {
        formAlert.hidden = true;
      }, 7000);
    }
  }

  if (contactForm) {
    const fields = ['name', 'email', 'message']
      .map((fieldName) => contactForm.querySelector(`[name="${fieldName}"]`))
      .filter(Boolean);

    const clearFieldError = (field) => {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    };

    fields.forEach((field) => {
      field.addEventListener('input', () => clearFieldError(field));
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = contactForm.querySelector('[name="name"]');
      const email = contactForm.querySelector('[name="email"]');
      const message = contactForm.querySelector('[name="message"]');

      fields.forEach(clearFieldError);

      const emptyFields = [name, email, message].filter((el) => !el?.value.trim());
      if (emptyFields.length > 0) {
        showAlert('error', 'Please fill in all required fields.');
        emptyFields.forEach((el) => {
          el.setAttribute('aria-invalid', 'true');
          el.setAttribute('aria-describedby', 'form-alert');
        });
        emptyFields[0].focus();
        return;
      }

      if (!email.checkValidity()) {
        showAlert('error', 'Please enter a valid email address.');
        email.setAttribute('aria-invalid', 'true');
        email.setAttribute('aria-describedby', 'form-alert');
        email.focus();
        return;
      }

      const submitBtn = contactForm.querySelector('.submit-btn');
      const originalText = submitBtn ? submitBtn.textContent : 'Send message';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      try {
        const response = await fetch(FORMSPREE_URL, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { Accept: 'application/json' }
        });

        if (response.ok) {
          showAlert('success', 'Message sent. I will reply shortly.');
          contactForm.reset();
        } else {
          const data = await response.json().catch(() => ({}));
          const rawMsg = Array.isArray(data?.errors)
            ? data.errors.map((item) => item.message).join(', ')
            : 'Unable to send message. Please email zinoo.dev@gmail.com directly.';
          showAlert('error', rawMsg);
        }
      } catch {
        showAlert('error', 'Network error. Please check your connection or email zinoo.dev@gmail.com.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      }
    });
  }
});
