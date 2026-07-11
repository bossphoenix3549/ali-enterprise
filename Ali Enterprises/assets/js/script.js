/**
 * Ali Enterprises - Main JavaScript
 * Handles navigation, animations, FAQ, gallery lightbox, and form
 */

(function () {
  'use strict';

  /* --- Constants --- */
  const WHATSAPP_URL = 'https://wa.me/919768323519?text=Hello%20Ali%20Enterprises,%20I%20would%20like%20to%20enquire%20about%20your%20products.';
  const PHONE_NUMBER = 'tel:+919768323519';

  /* --- DOM Elements --- */
  const navbar = document.querySelector('.navbar');
  const navbarToggle = document.querySelector('.navbar__toggle');
  const navbarMenu = document.querySelector('.navbar__menu');
  const backToTop = document.querySelector('.back-to-top');
  const faqItems = document.querySelectorAll('.faq-item');
      const contactForm = document.querySelector('#contact-form');

  /* --- Sticky Navbar Scroll Effect --- */
  function handleNavbarScroll() {
    if (!navbar) return;
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  /* --- Mobile Navigation Toggle --- */
  function initMobileNav() {
    if (!navbarToggle || !navbarMenu) return;

    navbarToggle.addEventListener('click', function () {
      navbarToggle.classList.toggle('active');
      navbarMenu.classList.toggle('active');
      document.body.style.overflow = navbarMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu on link click
    navbarMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navbarToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    // Close menu on outside click
    document.addEventListener('click', function (e) {
      if (!navbar.contains(e.target) && navbarMenu.classList.contains('active')) {
        navbarToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  /* --- Active Nav Link Highlighting --- */
  function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar__menu a');

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* --- Scroll Fade-in Animations --- */
  function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');

    if (!animatedElements.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    animatedElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --- Back to Top Button --- */
  function initBackToTop() {
    if (!backToTop) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --- FAQ Accordion --- */
  function initFAQ() {
    faqItems.forEach(function (item) {
      const question = item.querySelector('.faq-item__question');
      if (!question) return;

      question.addEventListener('click', function () {
        const isActive = item.classList.contains('active');

        // Close all other items
        faqItems.forEach(function (other) {
          other.classList.remove('active');
        });

        // Toggle current item
        if (!isActive) {
          item.classList.add('active');
        }
      });
    });
  }

  /* --- Contact Form Handler --- */
  function initContactForm() {
    if (!contactForm) return;

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = contactForm.querySelector('[name="name"]').value.trim();
      const phone = contactForm.querySelector('[name="phone"]').value.trim();
      const email = contactForm.querySelector('[name="email"]').value.trim();
      const product = contactForm.querySelector('[name="product"]').value;
      const message = contactForm.querySelector('[name="message"]').value.trim();

      if (!name || !phone) {
        alert('Please fill in your name and phone number.');
        return;
      }

      // Build WhatsApp message from form data
      let waMessage = 'Hello Ali Enterprises, I would like to enquire about your products.\n\n';
      waMessage += 'Name: ' + name + '\n';
      waMessage += 'Phone: ' + phone + '\n';
      if (email) waMessage += 'Email: ' + email + '\n';
      if (product) waMessage += 'Product: ' + product + '\n';
      if (message) waMessage += 'Message: ' + message;

      const encodedMessage = encodeURIComponent(waMessage);
      window.open('https://wa.me/919768323519?text=' + encodedMessage, '_blank');

      contactForm.reset();
    });
  }

  /* --- Enquire Now Buttons --- */
  function initEnquireButtons() {
    document.querySelectorAll('[data-enquire]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const productName = btn.getAttribute('data-enquire') || 'your products';
        const message = encodeURIComponent(
          'Hello Ali Enterprises, I would like to enquire about ' + productName + '.'
        );
        window.open('https://wa.me/919768323519?text=' + message, '_blank');
      });
    });
  }

  /* --- Smooth Scroll for Anchor Links --- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const offset = navbar ? navbar.offsetHeight : 0;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });
  }

  /* --- Initialize All --- */
  function init() {
    handleNavbarScroll();
    initMobileNav();
    setActiveNavLink();
    initScrollAnimations();
    initBackToTop();
    initFAQ();
        initContactForm();
    initEnquireButtons();
    initSmoothScroll();

    window.addEventListener('scroll', handleNavbarScroll);
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
