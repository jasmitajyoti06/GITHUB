/*
  script.js
  Light JS for mobile nav toggle and contact form behavior
*/

// Mobile navigation toggle
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
if(navToggle){
  navToggle.addEventListener('click', ()=>{
    nav.classList.toggle('open');
    // simple ARIA and visual switch
    navToggle.textContent = nav.classList.contains('open') ? '✕' : '☰';
  })
}

// Close mobile nav when a link is clicked (small screens)
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click', ()=>{
  if(nav.classList.contains('open')){
    nav.classList.remove('open');
    navToggle.textContent = '☰';
  }
}))

// Contact form handling (demo)
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    // Read values (basic validation already from HTML)
    const data = new FormData(form);
    const name = data.get('name');
    const email = data.get('email');
    const message = data.get('message');

    // This is a demo: we show a success message and provide mailto link
    formMessage.innerHTML = `Thanks, ${name}! <a href="mailto:jasmitajyoti06@gmail.com?subject=Portfolio%20Contact&body=${encodeURIComponent(message)}">Send email</a>`;
    form.reset();
  })
}

// Small enhancement: keyboard close for nav
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape' && nav.classList.contains('open')){
    nav.classList.remove('open');
    if(navToggle) navToggle.textContent = '☰';
  }
})
