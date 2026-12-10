'use strict';

// ==================================================
// 01. MOBILE MENU AND NAVIGATION
// ==================================================
const nav = document.querySelector('#nav');
const menu = document.querySelector('.menu');

menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.querySelectorAll('a').forEach(a => {
            a.classList.toggle('active', a === link);
        });
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
    });
});

// ==================================================
// 02. CONTACT FORM AND VALIDATION
// ==================================================
const form = document.querySelector('#contact-form');
const result = document.querySelector('#result');
const prepared = document.querySelector('#prepared');
const status = document.querySelector('#status');

// Optional: enter a confirmed recipient email to open an email draft.
// Leave empty for the copy-message demo. No message is sent automatically.
const CONTACT_EMAIL = '';

form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const body = `From: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;

    prepared.value = `Subject: ${data.get('subject')}\n${body}`;
    result.hidden = false;
    status.textContent = 'Message prepared. You can copy it below. No message has been sent.';

    if (CONTACT_EMAIL) {
        location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(body)}`;
        status.textContent = 'Your email app has been requested. Send the draft there to complete delivery.';
    }
});

// ==================================================
// 03. COPY PREPARED MESSAGE
// ==================================================
const copyButton = document.querySelector('#copy');

copyButton.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(prepared.value);
        status.textContent = 'Message copied.';
    } catch {
        prepared.focus();
        prepared.select();
        status.textContent = 'Select and copy the message manually.';
    }
});

// ==================================================
// 04. AUTOMATIC FOOTER YEAR
// ==================================================
document.querySelector('#year').textContent = new Date().getFullYear();
