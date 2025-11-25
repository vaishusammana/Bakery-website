// Basic interactions: search, order, add to cart, contact form, menu filter, smooth scroll
// ===== Hero Animation Trigger =====
window.addEventListener("load", () => {
  const heroElements = document.querySelectorAll(".hero h1, .hero p, .hero .btn");
  heroElements.forEach(el => {
    el.style.animationPlayState = "running";
  });
});


document.addEventListener('DOMContentLoaded', () => {

  // Smooth scrolling for elements with data-scroll
  document.querySelectorAll('[data-scroll]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-scroll');
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  });

  // Search
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');
  searchBtn.addEventListener('click', doSearch);
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') doSearch();
  });
  function doSearch(){
    const q = (searchInput.value || '').trim();
    if(!q){ alert('Please type something to search (example: donut, birthday cake).'); return; }
    alert(`Searching for "${q}" — showing gallery and related items.`);
    const gallery = document.getElementById('gallery');
    if(gallery) gallery.scrollIntoView({behavior:'smooth'});
  }

  // Order button
  const orderBtn = document.getElementById('orderBtn');
  orderBtn.addEventListener('click', () => {
    alert('Thanks! Redirecting to contact/order form (demo).');
    const contact = document.getElementById('contact');
    if(contact) contact.scrollIntoView({behavior:'smooth'});
  });

  // Play video
  const playVideo = document.getElementById('playVideo');
  if(playVideo){
    playVideo.addEventListener('click', () => {
      alert('Demo video: imagine a short bakery video playing here.');
    });
  }

  // Add to Cart buttons
  document.querySelectorAll('.btn.add').forEach(b => {
    b.addEventListener('click', (e) => {
      const item = b.dataset.item || 'Item';
      alert(item + ' added to cart (demo).');
    });
  });

  // Contact form
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if(!name || !email || !message){ alert('Please fill all fields.'); return; }
      alert(`Thank you ${name}! Your message was sent. We'll contact you at ${email}.`);
      contactForm.reset();
      document.getElementById('home').scrollIntoView({behavior:'smooth'});
    });
  }

  // Reset form
  const resetFormBtn = document.getElementById('resetForm');
  if(resetFormBtn){
    resetFormBtn.addEventListener('click', () => {
      const form = document.getElementById('contactForm');
      if(form) form.reset();
    });
  }

  // Menu filter (simple client-side)
  const menuButtons = document.querySelectorAll('.menu-list .item');
  const menuCards = document.querySelectorAll('.menu-card');
  menuButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      menuButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      if(!filter || filter === 'all'){
        menuCards.forEach(c => c.style.display = '');
      } else {
        menuCards.forEach(c => {
          if(c.dataset.type === filter) c.style.display = '';
          else c.style.display = 'none';
        });
      }
    });
  });

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const navCenter = document.querySelector('.nav-center');
  if(menuToggle && navCenter){
    menuToggle.addEventListener('click', () => {
      navCenter.style.display = navCenter.style.display === 'flex' ? 'none' : 'flex';
      navCenter.style.flexDirection = 'column';
      navCenter.style.position = 'absolute';
      navCenter.style.top = '66px';
      navCenter.style.right = '18px';
      navCenter.style.background = 'rgba(255,255,255,0.96)';
      navCenter.style.padding = '10px 14px';
      navCenter.style.borderRadius = '10px';
      navCenter.style.boxShadow = '0 8px 26px rgba(107,90,74,0.08)';
    });
  }

});
// ===== Scroll Animation Script =====
const fadeEls = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
});
// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// ===== Navbar Active Link =====
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 60) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// ===== Mobile Menu Toggle =====
const menuIcon = document.getElementById('menu-icon');
const navMenu = document.querySelector('.nav-links');

menuIcon.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});
