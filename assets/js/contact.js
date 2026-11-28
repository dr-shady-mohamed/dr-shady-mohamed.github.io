/* ==========================================================================
   Contact Form Controller
   Safe, validated, no-fake-submit messaging routing
   ========================================================================== */

const ContactController = {
  init() {
    const form = document.getElementById('academic-contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit(form);
    });
  },

  handleSubmit(form) {
    // 1. Honeypot Anti-Spam Check
    const honeypot = form.querySelector('input[name="_website_hp"]');
    if (honeypot && honeypot.value) {
      console.warn('Spam detected via honeypot.');
      return;
    }

    const name = form.querySelector('#contact-name').value.trim();
    const org = form.querySelector('#contact-org').value.trim();
    const email = form.querySelector('#contact-email').value.trim();
    const reason = form.querySelector('#contact-reason').value;
    const message = form.querySelector('#contact-message').value.trim();
    const consent = form.querySelector('#contact-consent').checked;

    const alertBox = document.getElementById('contact-alert-box');
    const lang = App.currentLang || 'ar';

    if (!name || !email || !message || !consent) {
      alertBox.style.display = 'block';
      alertBox.className = 'badge';
      alertBox.style.backgroundColor = '#FEE2E2';
      alertBox.style.color = '#B91C1C';
      alertBox.style.padding = '0.75rem 1rem';
      alertBox.style.marginBottom = '1rem';
      alertBox.textContent = lang === 'ar' 
        ? 'يرجى استيفاء جميع الحقول المطلوبة والموافقة على سياسة التواصل.' 
        : 'Please complete all required fields and accept the communication policy.';
      return;
    }

    // Format professional outgoing text
    const reasonText = form.querySelector('#contact-reason option:checked').textContent;
    const bodyText = lang === 'ar'
      ? `الاسم: ${name}\nالمؤسسة/الجهة: ${org || 'غير محدد'}\nالبريد الإلكتروني: ${email}\nالغرض: ${reasonText}\n\nالرسالة:\n${message}`
      : `Name: ${name}\nOrganization: ${org || 'Not specified'}\nEmail: ${email}\nReason: ${reasonText}\n\nMessage:\n${message}`;

    // Prompt user with instant options (WhatsApp or Direct Email)
    const encodedWa = encodeURIComponent(
      lang === 'ar'
        ? `مرحباً د. شادي، أرغب في التواصل مع حضرتك بخصوص: ${reasonText}\n\nالاسم: ${name}\nالجهة: ${org}\nالبريد: ${email}\nنص الرسالة: ${message}`
        : `Hello Dr. Shady, I would like to connect regarding: ${reasonText}\n\nName: ${name}\nOrg: ${org}\nEmail: ${email}\nMessage: ${message}`
    );

    const waUrl = `https://wa.me/201094884999?text=${encodedWa}`;
    const mailtoUrl = `mailto:dr.shady.m.a@gmail.com?subject=${encodeURIComponent(reasonText + ' - ' + name)}&body=${encodeURIComponent(bodyText)}`;

    alertBox.style.display = 'block';
    alertBox.className = 'badge';
    alertBox.style.backgroundColor = '#ECFDF5';
    alertBox.style.color = '#065F46';
    alertBox.style.padding = '1rem';
    alertBox.style.marginBottom = '1rem';
    alertBox.innerHTML = `
      <p style="font-weight: 700; margin-bottom: 0.5rem;">
        ${lang === 'ar' ? 'تم تجهيز رسالتك بنجاح! اختر وسيلة الإرسال المباشرة:' : 'Your message is ready! Choose direct send method:'}
      </p>
      <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold" style="font-size: 0.85rem; padding: 0.4rem 0.8rem;">
          ${lang === 'ar' ? 'إرسال عبر واتساب' : 'Send via WhatsApp'}
        </a>
        <a href="${mailtoUrl}" class="btn btn-primary" style="font-size: 0.85rem; padding: 0.4rem 0.8rem;">
          ${lang === 'ar' ? 'إرسال عبر البريد الإلكتروني' : 'Send via Email'}
        </a>
      </div>
    `;
  }
};
