/* ================================================================
   JAVASCRIPT: Verifi Footer – Accordion, theme toggle, newsletter
   ================================================================ */

(function() {
  'use strict';

  // ----- ACCORDION (mobile) -----
  // const accordionHeaders = document.querySelectorAll('.accordion-header');
  // accordionHeaders.forEach(header => {
  //   header.addEventListener('click', function(e) {
  //     const content = this.nextElementSibling;
  //     const isOpen = content.classList.contains('open');
  //     // close others (better UX)
  //     document.querySelectorAll('.accordion-content').forEach(c => c.classList.remove('open'));
  //     document.querySelectorAll('.accordion-header').forEach(h => h.setAttribute('aria-expanded', 'false'));
  //     if (!isOpen) {
  //       content.classList.add('open');
  //       this.setAttribute('aria-expanded', 'true');
  //     }
      // if already open, it closes (toggle)
    //   if (isOpen) {
    //     content.classList.remove('open');
    //     this.setAttribute('aria-expanded', 'false');
    //   }
    // });

    // keyboard accessibility: Enter/Space
  //   header.addEventListener('keydown', (e) => {
  //     if (e.key === 'Enter' || e.key === ' ') {
  //       e.preventDefault();
  //       header.click();
  //     }
  //   });
  // });

  // ----- THEME SWITCH (smooth transition demo) -----
  // const themeBtn = document.getElementById('themeToggle');
  // let darkMode = false;
  // const footer = document.querySelector('.verifi-footer');
  // const body = document.body;

  // themeBtn.addEventListener('click', function() {
  //   darkMode = !darkMode;
  //   if (darkMode) {
  //     footer.style.background = '#1a2634';
  //     footer.style.color = '#eef1f5';
  //     footer.style.borderTopColor = 'rgba(255,255,255,0.08)';
  //     document.querySelectorAll('.footer-copy, .footer-center .heart-text, .footer-links a, .accordion-header, .accordion-content ul li a, .theme-toggle, .newsletter-wrap input, .social-mobile a').forEach(el => {
  //       if (el.style) el.style.color = '#eef1f5';
  //     });
  //     document.querySelector('.footer-center .heart-text').style.background = '#2a3848';
  //     document.querySelector('.footer-center .heart-text').style.color = '#eef1f5';
  //     document.querySelector('.newsletter-wrap').style.background = '#2a3848';
  //     document.querySelector('.newsletter-wrap input').style.color = '#eef1f5';
  //     document.querySelector('.newsletter-wrap input').style.background = 'transparent';
  //     themeBtn.style.background = '#2a3848';
  //     themeBtn.style.borderColor = 'rgba(255,255,255,0.15)';
  //     themeBtn.style.color = '#eef1f5';
  //     themeBtn.querySelector('i').className = 'fas fa-sun';
  //   } else {
  //     footer.style.background = '';
  //     footer.style.color = '';
  //     footer.style.borderTopColor = '';
  //     document.querySelectorAll('.footer-copy, .footer-center .heart-text, .footer-links a, .accordion-header, .accordion-content ul li a, .theme-toggle, .newsletter-wrap input, .social-mobile a').forEach(el => {
  //       if (el.style) el.style.color = '';
  //     });
  //     document.querySelector('.footer-center .heart-text').style.background = '';
  //     document.querySelector('.footer-center .heart-text').style.color = '';
  //     document.querySelector('.newsletter-wrap').style.background = '';
  //     document.querySelector('.newsletter-wrap input').style.color = '';
  //     document.querySelector('.newsletter-wrap input').style.background = '';
  //     themeBtn.style.background = '';
  //     themeBtn.style.borderColor = '';
  //     themeBtn.style.color = '';
  //     themeBtn.querySelector('i').className = 'fas fa-moon';
  //   }
  // });

  // ----- NEWSLETTER BUTTON (demo) -----
    // const subBtn = document.querySelector('.newsletter-wrap button');
    // const newsletterInput = document.getElementById('newsletterInput');
    // subBtn.addEventListener('click', function(e) {
    //   if (newsletterInput.value.trim() === '') {
    //     newsletterInput.style.border = '1px solid #d9534f';
    //     setTimeout(() => newsletterInput.style.border = '', 800);
    //     return;
    //   }
    //   alert('Thank you for subscribing! (demo)');
    //   newsletterInput.value = '';
    // });

  // optional: enter key on newsletter input
//   newsletterInput.addEventListener('keydown', (e) => {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//       subBtn.click();
//     }
//   });
// })();