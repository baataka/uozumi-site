document.addEventListener('DOMContentLoaded', () => {
  const CONTACT_EMAIL = 'umekana.0917@gmail.com';

  function openMail(subject, body) {
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  }

  // ==========================================
  // NAVIGATION: Hamburger Menu
  // ==========================================
  const hamburger = document.getElementById('nav-hamburger');
  const menu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav__link');

  if (hamburger && menu) {
    hamburger.addEventListener('click', () => {
      menu.classList.toggle('active');
      hamburger.classList.toggle('active');
      hamburger.setAttribute(
        'aria-expanded',
        hamburger.classList.contains('active') ? 'true' : 'false'
      );
      
      // ハンバーガーアイコンのアニメーション
      const spans = hamburger.querySelectorAll('span');
      if (hamburger.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    // リンククリック時にメニューを閉じる
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('active');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        const spans = hamburger.querySelectorAll('span');
        spans.forEach(span => span.style.transform = 'none');
        spans[1].style.opacity = '1';
      });
    });
  }

  // ==========================================
  // NAVIGATION: Scroll Effect
  // ==========================================
  const nav = document.getElementById('main-nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.style.padding = '0.8rem 2rem';
      nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)';
    } else {
      nav.style.padding = '1.2rem 2rem';
      nav.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
    }
  });

  // ==========================================
  // FORM INTERACTION: Open mail app
  // ==========================================
  const emailForm = document.getElementById('email-form');
  if (emailForm) {
    emailForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('support-name');
      const emailInput = document.getElementById('support-email');
      const agreeInput = document.getElementById('support-agree');

      if (!emailInput.value) {
        alert('メールアドレスを入力してください。');
        return;
      }

      if (agreeInput && !agreeInput.checked) {
        alert('「活動報告および選挙運動に関する電子メールの受信に同意する」にチェックを入れてください。');
        return;
      }

      const body = [
        'サポーター登録の申し込みです。',
        '',
        `お名前：${nameInput.value || '未入力'}`,
        `メールアドレス：${emailInput.value}`,
        '同意事項：活動報告および選挙運動に関する電子メールの受信に同意'
      ].join('\n');

      openMail('サポーター登録の申し込み', body);
    });
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const subject = document.getElementById('contact-subject').value || 'お問い合わせ';
      const message = document.getElementById('contact-message').value;

      if (!name || !email || !message) {
        alert('すべての必須項目を入力してください。');
        return;
      }

      const body = [
        'お問い合わせ内容です。',
        '',
        `お名前：${name}`,
        `メールアドレス：${email}`,
        `件名：${subject}`,
        '',
        'メッセージ：',
        message
      ].join('\n');

      openMail(`お問い合わせ：${subject}`, body);
    });
  }

  // ==========================================
  // SCROLL ANIMATIONS: Intersection Observer
  // ==========================================
  const animateElements = document.querySelectorAll('[data-animate]');
  
  // 初期状態の設定 (CSSに記述する代わりに、JSで初期透過度を設定してJSが無効な環境に対応)
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    
    const animationType = el.getAttribute('data-animate');
    if (animationType === 'fade-up') {
      el.style.transform = 'translateY(40px)';
    } else if (animationType === 'fade-left') {
      el.style.transform = 'translateX(40px)';
    } else if (animationType === 'fade-right') {
      el.style.transform = 'translateX(-40px)';
    }

    // 遅延指定がある場合
    const delay = el.getAttribute('data-delay');
    if (delay) {
      el.style.transitionDelay = `${delay}ms`;
    }
  });

  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.opacity = '1';
        el.style.transform = 'translate(0, 0)';
        observer.unobserve(el);
      }
    });
  }, observerOptions);

  animateElements.forEach(el => observer.observe(el));
});
