const $m=document.getElementById('mainMenu'),$t=document.getElementById('menuToggle');

  const WHATSAPP_NUMBER = "+9779764478480";

  function openWhatsAppChat() {
    const message = "Hello! I'm interested in your organic pineapples from Nepal Krishi Tatha Pasupanchi Farm.";
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  }

  /* ─── Smooth-scroll navigation ─── */
  function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const headerHeight = document.getElementById('siteHeader').offsetHeight;
    const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
    window.scrollTo({ top, behavior: 'smooth' });
    document.getElementById('mainMenu').classList.remove('is-open');
    document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
  }

  window.addEventListener('scroll', () => {
    document.getElementById('siteHeader').classList.toggle('is-scrolled', window.scrollY > 40);
  });

  function toggleMenu() {
    const isOpen = document.getElementById('mainMenu').classList.toggle('is-open');
    document.getElementById('menuToggle').setAttribute('aria-expanded', isOpen);
  }

  /* ─── Reveal-on-scroll animation ─── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal-on-scroll').forEach(el => revealObserver.observe(el));

  /* ─── Order popup ─── */
  function openOrderPopup(productName) {
    document.getElementById('orderPopup').classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (productName) {
      const productSelect = document.getElementById('orderProductChoice');
      for (let i = 0; i < productSelect.options.length; i++) {
        if (productSelect.options[i].text.includes(productName)) { productSelect.selectedIndex = i; break; }
      }
    }
  }

  function closeOrderPopup() {
    document.getElementById('orderPopup').classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function handleOrderPopupOverlayClick(event) {
    if (event.target === document.getElementById('orderPopup')) closeOrderPopup();
  }

  /* ─── Sending messages to WhatsApp ─── */
  function sendOrder() {
    const name    = document.getElementById('orderCustomerName').value.trim() || 'Customer';
    const phone   = document.getElementById('orderPhoneNumber').value.trim() || 'Not provided';
    const product = document.getElementById('orderProductChoice').value;
    const address = document.getElementById('orderDeliveryAddress').value.trim() || 'Not provided';
    const details = document.getElementById('orderExtraDetails').value.trim() || 'No additional details';
    const message = `🍍 *New Order - Nepal Krishi Tatha Pasupanchi Farm*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Product:* ${product}\n*Delivery Address:* ${address}\n*Details:* ${details}\n\n_Sent from website order form_`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  }

  function sendEnquiry() {
    const name    = document.getElementById('enquiryCustomerName').value.trim() || 'Visitor';
    const phone   = document.getElementById('enquiryPhoneNumber').value.trim() || 'Not provided';
    const message = document.getElementById('enquiryMessageText').value.trim() || 'General enquiry';
    const fullMessage = `📩 *Website Enquiry - Nepal Krishi Tatha Pasupanchi Farm*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Message:* ${message}\n\n_Sent from website contact form_`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMessage)}`, '_blank');
  }

  document.getElementById("currentYear").textContent = new Date().getFullYear();

  const heroSlides=document.querySelectorAll('#heroBackgroundSlides img');let slide=0;
function load(i){const s=heroSlides[i];if(s.dataset.src){s.src=s.dataset.src;delete s.dataset.src}}
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(heroSlides.length&&!calm)setInterval(()=>{const next=(slide+1)%heroSlides.length;load(next);heroSlides[slide].classList.remove('is-active');slide=next;heroSlides[slide].classList.add('is-active')},5000);
if(!calm&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:0});document.querySelectorAll('main section:not(#hero)').forEach(el=>{el.classList.add('lazy-in');io.observe(el)})}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$m.classList.remove('is-open');$t.setAttribute('aria-expanded','false')}});
const $=id=>document.getElementById(id),photos=[...document.querySelectorAll('.photo-grid img')];let cur=0;
function show(i){cur=i;$('photoViewerImage').src=photos[i].src;$('photoViewerImage').alt=$('photoViewerCaption').textContent=photos[i].alt;$('photoViewerPrevButton').disabled=!i;$('photoViewerNextButton').disabled=i===photos.length-1}
photos.forEach((p,i)=>{p.tabIndex=0;const open=()=>{show(i);$('photoViewerOverlay').classList.add('is-open')};p.onclick=open;p.onkeydown=e=>{if(e.key==='Enter')open()}});
function navigatePhotoViewer(d){if(photos[cur+d])show(cur+d)}
function closePhotoViewer(){$('photoViewerOverlay').classList.remove('is-open')}
function handlePhotoViewerOverlayClick(e){if(e.target===$('photoViewerOverlay'))closePhotoViewer()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeOrderPopup();if($('photoViewerOverlay'))closePhotoViewer()}});
