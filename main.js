import './style.css'

/* ==========================================================================
DATA
========================================================================== */

const PHONE = '0715 055144'
const PHONE_TEL = '+254715055144'
const WHATSAPP = '254715055144'
const ADDRESS = 'Norwich Mall, 1st Floor, Kimathi Street, Nairobi'
const SITE_URL = 'https://the-ultimate-look.kbo.co.ke'
const Builder_url = "https://nexoradesign.vercel.app"
const Builder_Name = "Nexora Studio"

const px = (id, w = 800) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

const services = [
  { title: 'Luxury Hair Styling', desc: 'Precision cuts, blowouts, and editorial finishes tailored to your features and lifestyle.', price: 'KES 2,500', img: px(3065209) },
  { title: 'Hair Coloring', desc: 'Balayage, highlights, and rich all-over color using premium, ammonia-free formulas.', price: 'KES 4,500', img: px(7388940) },
  { title: 'Hair Treatments', desc: 'Deep-conditioning rituals, keratin smoothing, and scalp therapy for healthy, luminous hair.', price: 'KES 3,000', img: px(3993444) },
  { title: 'Braiding', desc: 'Box braids, cornrows, and knotless styles crafted with premium fiber and gentle tension.', price: 'KES 2,800', img: px(32426283) },
  { title: 'Natural Hair Care', desc: 'Curl-defined cuts, twist-outs, and treatments that celebrate your natural texture.', price: 'KES 2,200', img: px(34191088) },
  { title: 'Nails', desc: 'Luxury gel extensions, sculpted acrylics, and bespoke nail art in a pristine setting.', price: 'KES 1,800', img: px(10420563) },
  { title: 'Pedicure', desc: 'Spa-grade foot rituals with exfoliation, massage, and flawless finishing.', price: 'KES 1,500', img: px(17056221) },
  { title: 'Manicure', desc: 'Gel and classic manicures with cuticle care, shaping, and long-lasting polish.', price: 'KES 1,200', img: px(3997390) },
  { title: 'Waxing', desc: 'Smooth, precise hair removal with gentle, skin-kind waxes for lasting results.', price: 'KES 800', img: px(6763621) },
  { title: 'Beauty Treatments', desc: 'Facials, makeup, and bridal artistry for every occasion that deserves radiance.', price: 'KES 3,500', img: px(14996840) },
]

const galleryImages = [
  px(32426283, 600), px(11515382, 600), px(34542714, 600), px(34191088, 600),
  px(14931950, 600), px(3252637, 600), px(37341510, 600), px(8857981, 600),
  px(8422334, 600), px(14296197, 600), px(30091520, 600), px(18071210, 600),
]


const team = [
  { name: 'Amara Otieno', role: 'Creative Director', exp: '5+ years in luxury hair styling', img: px(35644501, 600), ig: '#', tw: '#', in: '#' },
  { name: 'Wanjiru Kamau', role: 'Color Specialist', exp: '10+ years mastering balayage & color', img: px(18642554, 600), ig: '#', tw: '#', in: '#' },
  { name: 'Lola Adeyemi', role: 'Nail Artist', exp: '8+ years in luxury nail artistry', img: px(31871004, 600), ig: '#', tw: '#', in: '#' },
  { name: 'Zainab Mohammed', role: 'Beauty Therapist', exp: '12+ years in skincare & waxing', img: px(16122139, 600), ig: '#', tw: '#', in: '#' },
]

const testimonials = [
  { text: 'From the moment I walked in, I felt completely cared for. My balayage is the best I have ever had — the color is rich, dimensional, and exactly what I asked for. This is luxury done right.', name: 'Njeri Mwangi', role: 'Corporate Executive', img: px(29086752, 200) },
  { text: 'I came in for my bridal makeup and hair, and the team made me feel like the most beautiful version of myself. Every detail was perfect. I could not recommend The Ultimate Look more highly.', name: 'Sarah Kamau', role: 'Bride', img: px(29536876, 200) },
  { text: 'The attention to detail is unmatched in Nairobi. The salon is immaculate, the staff are true professionals, and the results speak for themselves. Worth every shilling.', name: 'Aisha Hassan', role: 'Influencer', img: px(36513013, 200) },
  { text: 'I have been a client for three years now. The consistency, the care, the quality — it never drops. This is the only salon I trust with my natural hair.', name: 'Grace Wambui', role: 'Marketing Director', img: px(18500476, 200) },
]

const faqs = [
  { q: 'How do I book an appointment?', a: 'You can book through the appointment form on this page, call us directly at 0715 055144, or message us on WhatsApp. We recommend booking in advance to secure your preferred time and stylist.' },
  { q: 'Do you offer consultations before coloring or major treatments?', a: 'Yes. We offer complimentary consultations for color transformations and major treatments. This allows our stylists to assess your hair, discuss your goals, and recommend the best approach.' },
  { q: 'What are your price ranges?', a: 'Our services start from KES 800 for waxing and manicures, with hair services ranging from KES 2,200 to KES 4,500+. Final pricing depends on hair length, density, and the complexity of the service. We will always confirm the price before we begin.' },
  { q: 'What payment methods do you accept?', a: 'We accept M-Pesa, all major debit and credit cards, and cash. Payment is due at the completion of your service.' },
  { q: 'Where are you located?', a: 'We are on the 1st floor of Norwich Mall, Kimathi Street, Nairobi — directly opposite the Hilton Hotel. There is parking available in the mall and nearby.' },
  { q: 'What is your cancellation policy?', a: 'We kindly ask for at least 24 hours notice for cancellations or rescheduling. This allows us to offer the slot to another client. Late cancellations may incur a 50% service fee.' },
]

const whyChoose = [
  { icon: 'scissors', title: 'Professional Stylists', desc: 'A team of certified, experienced artists who treat every client as a canvas.' },
  { icon: 'sparkle', title: 'Premium Products', desc: 'Only luxury, salon-grade brands that protect and elevate your hair and skin.' },
  { icon: 'gem', title: 'Modern Equipment', desc: 'State-of-the-art tools and technology for precise, lasting results.' },
  { icon: 'heart', title: 'Personalized Experience', desc: 'Every service is tailored to your features, lifestyle, and personal taste.' },
  { icon: 'leaf', title: 'Relaxing Environment', desc: 'A serene, beautifully designed space that makes every visit an escape.' },
  { icon: 'star', title: 'Attention to Detail', desc: 'From consultation to finish, no detail is ever overlooked.' },
]

const process = [
  { num: '01', title: 'Choose Service', desc: 'Browse our menu and select the treatment that speaks to you.' },
  { num: '02', title: 'Book Appointment', desc: 'Reserve your slot online, by phone, or via WhatsApp.' },
  { num: '03', title: 'Visit Salon', desc: 'Arrive, relax, and let our stylists work their craft.' },
  { num: '04', title: 'Look Amazing', desc: 'Walk out feeling radiant, confident, and completely transformed.' },
]

const instaImages = [
  px(7755460, 400), px(8834043, 400), px(36587243, 400), px(34930123, 400), px(7697716, 400), px(11169551, 400),
]

/* ==========================================================================
ICONS
========================================================================== */

const icons = {
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  arrowDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M6 13l6 6 6-6"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.55.93.95-3.46-.22-.36a9.38 9.38 0 0 1-1.44-5.03c0-5.18 4.22-9.4 9.41-9.4 2.51 0 4.87.98 6.65 2.76a9.35 9.35 0 0 1 2.75 6.65c0 5.18-4.22 9.4-9.4 9.4zM20.52 3.49A11.78 11.78 0 0 0 12.04 0C5.46 0 .11 5.35.11 11.93c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.9 11.9 0 0 0 5.74 1.46h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.49-8.45z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
  zoom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>`,
  chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>`,
  scissors: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>`,
  sparkle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>`,
  gem: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 3h12l4 6-10 12L2 9l4-6z"/><path d="M2 9h20M12 3l-4 6 4 12 4-12-4-6"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 20A7 7 0 0 1 9.8 6.1C15 5 19 1 19 1s2 8-2 13c-2 2.5-6 6-6 6z"/><path d="M2 21c0-3 1.85-5.36 5.5-6.5"/></svg>`,
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor">
  <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.019 4.388 11.006 10.125 11.927v-8.437H7.078v-3.49h3.047V9.41c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.079 24 18.092 24 12.073z"/>
</svg>`,
  twitter: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.063 2.063 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>`,
  baArrows: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 5l-4 4 4 4M16 5l4 4-4 4M14 4l-4 16"/></svg>`,
}

/* ==========================================================================
   HTML BUILDER
   ========================================================================== */

const navHTML = `
  <nav class="navbar" id="navbar">
    <div class="nav-inner">
      <a href="#home" class="nav-logo">The Ultimate<em>Look</em></a>
      <ul class="nav-menu">
        <li><a href="#about" class="nav-link">About</a></li>
        <li><a href="#services" class="nav-link">Services</a></li>
        <li><a href="#gallery" class="nav-link">Gallery</a></li>
        <li><a href="#team" class="nav-link">Team</a></li>
        <li><a href="#testimonials" class="nav-link">Reviews</a></li>
        <li><a href="#contact" class="nav-link">Contact</a></li>
      </ul>
      <div class="nav-cta">
        <a href="#booking" class="btn btn-gold"><span>Book Appointment</span></a>
      </div>
      <button class="nav-toggle" id="navToggle" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>
  <div class="mobile-menu" id="mobileMenu">
    <a href="#about">About</a>
    <a href="#services">Services</a>
    <a href="#gallery">Gallery</a>
    <a href="#team">Team</a>
    <a href="#testimonials">Reviews</a>
    <a href="#contact">Contact</a>
    <a href="#booking" class="btn btn-gold"><span>Book Appointment</span></a>
  </div>
`

const loaderHTML = `
  <div class="loader" id="loader">
    <div class="loader-brand">
      ${'The Ultimate Look'.split('').map((c, i) => c === ' ' ? '<span>&nbsp;</span>' : `<span style="animation-delay:${i * 0.05}s">${c}</span>`).join('')}
    </div>
    <div class="loader-bar"></div>
  </div>
`

const heroHTML = `
  <section class="hero" id="home">
    <div class="hero-bg" id="hero-bg"></div>
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <div class="hero-inner">
        <p class="hero-eyebrow">Luxury Hair & Beauty Studio · Nairobi</p>
        <h1>Luxury Beauty <em>Crafted</em><br>for the Modern Woman</h1>
        <p class="desc">Where precision meets artistry. Experience premium hair styling, color, nails, and beauty treatments in the heart of Nairobi.</p>
        <div class="hero-actions">
          <a href="#booking" class="btn btn-gold"><span>Book Appointment</span>${icons.arrow}</a>
          <a href="#services" class="btn btn-ghost"><span>Explore Services</span></a>
        </div>
      </div>
    </div>
    <div class="scroll-indicator">
      <span>Scroll</span>
      <div class="scroll-line"></div>
    </div>
  </section>
  `


const trustHTML = `
  <section class="trust">
    <div class="container">
      <div class="stats-grid">
        <div class="stat reveal"><div class="stat-num" data-count="15" data-suffix="+">0</div><div class="stat-label">Years Experience</div></div>
        <div class="stat reveal reveal-delay-1"><div class="stat-num" data-count="85" data-suffix="K+">0</div><div class="stat-label">Followers</div></div>
        <div class="stat reveal reveal-delay-2"><div class="stat-num" data-count="300" data-suffix="+">0</div><div class="stat-label">Five-Star Reviews</div></div>
        <div class="stat reveal reveal-delay-3"><div class="stat-num" data-count="10" data-suffix="K+">0</div><div class="stat-label">Happy Clients</div></div>
      </div>
    </div>
  </section>
`

const aboutHTML = `
  <section class="section" id="about">
    <div class="container">
      <div class="about-grid">
        <div class="about-images reveal-left">
          <div class="about-img-main"><img src="${px(3997384, 800)}" alt="Luxury salon interior" loading="lazy" /></div></i>
          <div class="about-img-sub"><img src="${px(3992884, 600)}" alt="Hair styling session" loading="lazy" /></div>
          <div class="about-badge"><div class="num">15+</div><div class="txt">Years of<br>Craft</div></div>
        </div>
        <div class="about-content reveal-right">
          <span class="eyebrow">Our Story</span>
          <h2>Where Artistry <em>Meets</em> Elegance</h2>
          <p>The Ultimate Look Salon was born from a passion for beauty and a commitment to excellence. For over fifteen years, we have set the standard for luxury hair and beauty in Nairobi — combining world-class technique with a deeply personal touch.</p>
          <p>Every visit is an experience. From the moment you enter, you are cared for by master stylists who understand that true beauty is in the details.</p>
          <div class="about-features">
            <div class="about-feature">
              <div class="icon">${icons.sparkle}</div>
              <div><h4>Premium Products</h4><p>Only the finest, salon-grade brands.</p></div>
            </div>
            <div class="about-feature">
              <div class="icon">${icons.scissors}</div>
              <div><h4>Master Stylists</h4><p>Artists with years of elite training.</p></div>
            </div>
            <div class="about-feature">
              <div class="icon">${icons.heart}</div>
              <div><h4>Personalized Care</h4><p>Tailored to you, every single time.</p></div>
            </div>
            <div class="about-feature">
              <div class="icon">${icons.gem}</div>
              <div><h4>Luxury Experience</h4><p>A serene, refined atmosphere.</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
`

const servicesHTML = `
  <section class="section services" id="services">
    <div class="container">
      <div class="section-header reveal">
        <span class="eyebrow">What We Do</span>
        <h2 class="section-title">Our <em>Services</em></h2>
        <p class="section-intro">A full spectrum of luxury beauty services, each delivered with precision, care, and an unwavering commitment to quality.</p>
      </div>
      <div class="services-grid">
        ${services.map((s, i) => `
          <article class="service-card reveal reveal-delay-${(i % 3) + 1}">
            <div class="service-img">
              <img src="${s.img}" alt="${s.title}" loading="lazy" />
              <div class="service-price"><span class="from">From </span>${s.price}</div>
            </div>
            <div class="service-body">
              <h3>${s.title}</h3>
              <p>${s.desc}</p>
              <a href="#booking" class="service-link">Learn More ${icons.arrow}</a>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  </section>
`

const galleryHTML = `
  <section class="section" id="gallery">
    <div class="container">
      <div class="section-header reveal">
        <span class="eyebrow">Our Work</span>
        <h2 class="section-title">Featured <em>Gallery</em></h2>
        <p class="section-intro">A curated selection of our recent work — where vision, skill, and artistry come together.</p>
      </div>
      <div class="gallery-grid reveal-scale">
        ${galleryImages.map((img, i) => `
          <div class="gallery-item" data-img="${img}">
            <img src="${img}" alt="Gallery image ${i + 1}" loading="lazy" />
            <div class="zoom">${icons.zoom}</div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
  <div class="lightbox" id="lightbox">
    <button class="lightbox-close" id="lightboxClose" aria-label="Close">${icons.close}</button>
    <img src="" alt="Gallery image" id="lightboxImg" />
  </div>
`

const whyHTML = `
  <section class="section why" id="why">
    <div class="container">
      <div class="section-header reveal">
        <span class="eyebrow">The Difference</span>
        <h2 class="section-title">Why Choose <em>Us</em></h2>
        <p class="section-intro">Six reasons discerning clients across Nairobi trust us with their beauty.</p>
      </div>
      <div class="why-grid">
        ${whyChoose.map((w, i) => `
          <div class="why-card reveal reveal-delay-${(i % 3) + 1}">
            <div class="why-icon">${icons[w.icon]}</div>
            <h3>${w.title}</h3>
            <p>${w.desc}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
`

const testimonialsHTML = `
  <section class="section" id="testimonials">
    <div class="container">
      <div class="section-header reveal">
        <span class="eyebrow">Client Love</span>
        <h2 class="section-title">What They <em>Say</em></h2>
      </div>
      <div class="testimonials-slider reveal">
        <div class="testimonials-track" id="testimonialsTrack">
          ${testimonials.map(t => `
            <div class="testimonial">
              <div class="testimonial-quote">&ldquo;</div>
              <p class="testimonial-text">${t.text}</p>
              <div class="testimonial-stars">${icons.star.repeat(5)}</div>
              <div class="testimonial-author">
                <div class="testimonial-avatar"><img src="${t.img}" alt="${t.name}" loading="lazy" /></div>
                <div>
                  <div class="testimonial-name">${t.name}</div>
                  <div class="testimonial-role">${t.role}</div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="testimonial-nav">
          <button id="testPrev" aria-label="Previous">${icons.chevronLeft}</button>
          <button id="testNext" aria-label="Next">${icons.chevronRight}</button>
        </div>
        <div class="testimonial-dots" id="testDots">
          ${testimonials.map((_, i) => `<button data-dot="${i}" class="${i === 0 ? 'active' : ''}" aria-label="Testimonial ${i + 1}"></button>`).join('')}
        </div>
      </div>
    </div>
  </section>
`

const beforeAfterHTML = `
  <section class="section before-after" id="before-after">
    <div class="container">
      <div class="section-header reveal">
        <span class="eyebrow">The Transformation</span>
        <h2 class="section-title">Before & <em>After</em></h2>
        <p class="section-intro">Drag the slider to see the difference our artistry makes.</p>
      </div>
      <div class="ba-container reveal-scale" id="baContainer">
        <img class="ba-img" src="${px(3992876, 900)}" alt="Before" />
        <div class="ba-after-wrap" id="baAfterWrap">
          <img class="ba-img" src="${px(3993444, 900)}" alt="After" />
          <div class="ba-label after" style="z-index:9000;">After</div>
        </div>
        <div class="ba-label before">Before</div>
        <div class="ba-handle" id="baHandle">
          <div class="ba-handle-btn">${icons.baArrows}</div>
        </div>
      </div>
    </div>
  </section>
`

const teamHTML = `
  <section class="section" id="team">
    <div class="container">
      <div class="section-header reveal">
        <span class="eyebrow">Meet the Artists</span>
        <h2 class="section-title">Our <em>Team</em></h2>
        <p class="section-intro">The talented hands behind every transformation.</p>
      </div>
      <div class="team-grid">
        ${team.map((m, i) => `
          <div class="team-card reveal reveal-delay-${(i % 4) + 1}">
            <div class="team-img"><img src="${m.img}" alt="${m.name}" loading="lazy" /></div>
            <div class="team-info">
              <h3>${m.name}</h3>
              <div class="team-role">${m.role}</div>
              <div class="team-exp">${m.exp}</div>
              <div class="team-socials">
                <a href="${m.ig}" aria-label="Instagram">${icons.instagram}</a>
                <a href="${m.tw}" aria-label="Twitter">${icons.twitter}</a>
                <a href="${m.in}" aria-label="LinkedIn">${icons.linkedin}</a>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
`

const processHTML = `
  <section class="section process" id="process">
    <div class="container">
      <div class="section-header reveal">
        <span class="eyebrow">How It Works</span>
        <h2 class="section-title">The <em>Experience</em></h2>
        <p class="section-intro">Four simple steps to your most beautiful self.</p>
      </div>
      <div class="process-timeline">
        ${process.map((p, i) => `
          <div class="process-step reveal reveal-delay-${i + 1}">
            <div class="process-num">${p.num}</div>
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
`

const instaHTML = `
  <section class="section" id="instagram">
    <div class="container">
      <div class="section-header reveal">
        <span class="eyebrow">Follow Us</span>
        <h2 class="section-title"><em>@</em>theultimatelook</h2>
        <p class="section-intro">Daily inspiration, behind-the-scenes, and our latest work.</p>
      </div>
    </div>
    <div class="insta-grid reveal-scale">
      ${instaImages.map(img => `
        <a class="insta-item" href="https://www.facebook.com/TheUltimateLookBarberSalon" target="_blank" rel="noopener">
          <img src="${img}" alt="Instagram post" loading="lazy" />
          <div class="insta-icon">${icons.facebook}</div>
        </a>
      `).join('')}
    </div>
  </section>
`

const faqHTML = `
  <section class="section" id="faq">
    <div class="container">
      <div class="section-header reveal">
        <span class="eyebrow">Questions</span>
        <h2 class="section-title">Frequently <em>Asked</em></h2>
      </div>
      <div class="faq-list">
        ${faqs.map((f, i) => `
          <div class="faq-item reveal" data-faq="${i}">
            <button class="faq-q">
              <span>${f.q}</span>
              <span class="icon">${icons.plus}</span>
            </button>
            <div class="faq-a"><div class="faq-a-inner">${f.a}</div></div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
`

const bookingHTML = `
  <section class="section booking" id="booking">
    <div class="container">
      <div class="booking-grid">
        <div class="booking-content reveal-left">
          <span class="eyebrow">Reserve Your Visit</span>
          <h2>Book Your <em>Appointment</em></h2>
          <p>Secure your spot with Nairobi's premier luxury salon. Tell us what you need and when you'd like to come in — we'll confirm your booking within the hour.</p>
          <div class="booking-perks">
            <div class="booking-perk">${icons.check} Complimentary consultation for all new clients</div>
            <div class="booking-perk">${icons.check} Confirmation within one hour during business hours</div>
            <div class="booking-perk">${icons.check} Flexible rescheduling with 24 hours notice</div>
          </div>
        </div>
        <div class="booking-form reveal-right">
          <form id="bookingForm">
            <div class="form-row">
              <div class="form-group">
                <label for="bf-name">Full Name</label>
                <input type="text" id="bf-name" name="name" required placeholder="Jane Doe" />
              </div>
              <div class="form-group">
                <label for="bf-phone">Phone</label>
                <input type="tel" id="bf-phone" name="phone" required placeholder="07XX XXX XXX" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="bf-service">Service</label>
                <select id="bf-service" name="service" required>
                  <option value="">Select a service</option>
                  ${services.map(s => `<option value="${s.title}">${s.title}</option>`).join('')}
                  <option value="Multiple Services">Multiple Services</option>
                  <option value="Not Sure">Not Sure — Need Advice</option>
                </select>
              </div>
              <div class="form-group">
                <label for="bf-date">Preferred Date</label>
                <input type="date" id="bf-date" name="date" required />
              </div>
            </div>
            <div class="form-group">
              <label for="bf-notes">Notes (optional)</label>
              <textarea id="bf-notes" name="notes" placeholder="Tell us about your hair, skin, or what you're looking for..."></textarea>
            </div>
            <button type="submit" class="btn btn-primary"><span>Request Appointment</span>${icons.arrow}</button>
          </form>
          <div class="form-success" id="formSuccess">
            <div class="icon">${icons.check}</div>
            <h3>Request Received</h3>
            <p>Thank you. We will call you within the hour to confirm your appointment. For urgent bookings, call us at ${PHONE}.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
`

const contactHTML = `
  <section class="section" id="contact">
    <div class="container">
      <div class="section-header reveal">
        <span class="eyebrow">Get in Touch</span>
        <h2 class="section-title">Visit <em>Us</em></h2>
        <p class="section-intro">We're in the heart of Nairobi, ready to welcome you.</p>
      </div>
      <div class="contact-grid">
        <div class="contact-info reveal-left">
          <a class="contact-card" href="tel:${PHONE_TEL}">
            <div class="icon">${icons.phone}</div>
            <div><h4>Call Us</h4><p>${PHONE}</p></div>
          </a>
          <a class="contact-card" href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">
            <div class="icon">${icons.whatsapp}</div>
            <div><h4>WhatsApp</h4><p>Chat with us</p></div>
          </a>
          <div class="contact-card">
            <div class="icon">${icons.mapPin}</div>
            <div><h4>Location</h4><p>${ADDRESS}</p></div>
          </div>
          <div class="contact-hours">
            <h4>Business Hours</h4>
            <div class="hours-row"><span class="day">Monday — Friday</span><span class="time">8:00 AM — 20:00 PM</span></div>
            <div class="hours-row"><span class="day">Saturday</span><span class="time">8:00 AM — 22:00 PM</span></div>
            <div class="hours-row"><span class="day">Sunday</span><span class="time closed">Closed</span></div>
          </div>
        </div>
        <div class="contact-map reveal-right">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.816369755326!2d36.8243660735006!3d-1.2840836356206438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f112990d6e78d%3A0x8e600febc16adcec!2sUltimate-Look%20Barber%20And%20Salon!5e0!3m2!1sen!2ske!4v1783854745480!5m2!1sen!2ske" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="The Ultimate Look Salon Location"></iframe>
        </div>
      </div>
    </div>
  </section>
`

const footerHTML = `
  <footer class="footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="logo">The Ultimate<em>Look</em></div>
          <p>Luxury hair and beauty crafted for the modern woman. Located at Norwich Mall, Kimathi Street, Nairobi.</p>
          <div class="footer-socials">
            <a href="https://instagram.com" onclick="event.preventDefault(); alert('Social Link Unavailable!');" target="_blank" rel="noopener" aria-label="Instagram">${icons.instagram}</a>

            <a href="https://www.twitter.com"  onclick="event.preventDefault();alert('Social Link Unavailable!')" target="_blank" rel="noopener" aria-label="Twitter">${icons.twitter}</a>

            <a href="https://www.facebook.com/TheUltimateLookBarberSalon" target="_blank" rel="noopener" aria-label="Facebook">${icons.facebook}</a>

            <a href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener" aria-label="WhatsApp">${icons.whatsapp}</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="#services">Hair Styling</a></li>
            <li><a href="#services">Hair Coloring</a></li>
            <li><a href="#services">Hair Treatments</a></li>
            <li><a href="#services">Braiding</a></li>
            <li><a href="#services">Natural Hair</a></li>
            <li><a href="#services">Nails & Beauty</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#team">Our Team</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#testimonials">Reviews</a></li>
            <li><a href="#booking">Book Now</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div class="footer-newsletter">
          <h4>Newsletter</h4>
          <p>Join our list for beauty tips, exclusive offers, and early access to new services.</p>
          <form id="newsletterForm">
            <input type="email" placeholder="Your email address" required />
            <button type="submit" aria-label="Subscribe">${icons.send}</button>
          </form>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} The Ultimate Look Salon. All rights reserved.</p>
        <p>${ADDRESS} · <a href="tel:${PHONE_TEL}">${PHONE}</a>
        <span class="author" style="margin-left:20px;">Crafted by <a style="color:#C8A951;" href="${Builder_url}" target="_blank">${Builder_Name}</a></span>
        </p>
      </div>
    </div>
  </footer>
`

const whatsappHTML = `
  <a class="whatsapp-float" href="https://wa.me/${WHATSAPP}?text=Hello%20The%20Ultimate%20Look%20Salon%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${icons.whatsapp}</a>
`

/* ==========================================================================
RENDER
========================================================================== */

document.querySelector('#app').innerHTML = `
  ${loaderHTML}
  ${navHTML}
  ${heroHTML}
  ${trustHTML}
  ${aboutHTML}
  ${servicesHTML}
  ${galleryHTML}
  ${whyHTML}
  ${testimonialsHTML}
  ${beforeAfterHTML}
  ${teamHTML}
  ${processHTML}
  ${instaHTML}
  ${faqHTML}
  ${bookingHTML}
  ${contactHTML}
  ${footerHTML}
  ${whatsappHTML}
`

/* ==========================
   HERO BACKGROUND SLIDESHOW
========================== */

const heroBg = document.getElementById("hero-bg");

if (heroBg) {
  const images = [
    "https://images.pexels.com/photos/5933469/pexels-photo-5933469.jpeg",
    "https://images.pexels.com/photos/7031713/pexels-photo-7031713.jpeg",
    "https://images.pexels.com/photos/7258702/pexels-photo-7258702.jpeg",
    "https://images.pexels.com/photos/11169551/pexels-photo-11169551.jpeg",
    "https://images.pexels.com/photos/7984914/pexels-photo-7984914.jpeg",
    "https://images.pexels.com/photos/38300039/pexels-photo-38300039.jpeg"
  ];

  let currentImage = 0;

  heroBg.style.backgroundImage = `url("${images[currentImage]}")`;
  heroBg.style.opacity = "1";

  setInterval(() => {
    // Begin fade out
    heroBg.style.opacity = "0";

    // Change image after 100ms
    setTimeout(() => {
      currentImage = (currentImage + 1) % images.length;
      heroBg.style.backgroundImage = `url("${images[currentImage]}")`;

      // Restart zoom animation
      heroBg.style.animation = "none";
      heroBg.offsetHeight; // Force reflow
      heroBg.style.animation = "heroZoom 8s var(--ease) forwards";

      // Fade back in
      heroBg.style.opacity = "1";
    }, 100);

  }, 8000);
}


/* ==========================================================================
   LOADER
   ========================================================================== */

window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden')
  }, 1600)
})

/* ==========================================================================
   NAVBAR — scroll state + mobile menu
   ========================================================================== */

const navbar = document.getElementById('navbar')
const navToggle = document.getElementById('navToggle')
const mobileMenu = document.getElementById('mobileMenu')

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled')
  } else {
    navbar.classList.remove('scrolled')
  }
}, { passive: true })

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active')
  mobileMenu.classList.toggle('active')
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : ''
})

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active')
    mobileMenu.classList.remove('active')
    document.body.style.overflow = ''
  })
})

/* ==========================================================================
   SCROLL REVEAL — IntersectionObserver
   ========================================================================== */

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
      revealObserver.unobserve(entry.target)
    }
  })
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' })

document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
  revealObserver.observe(el)
})

/* ==========================================================================
   STAT COUNTERS
   ========================================================================== */

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target
      const target = parseInt(el.dataset.count, 10)
      const suffix = el.dataset.suffix || ''
      const duration = 2000
      const start = performance.now()
      const animate = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        el.textContent = Math.floor(eased * target) + suffix
        if (progress < 1) requestAnimationFrame(animate)
        else el.textContent = target + suffix
      }
      requestAnimationFrame(animate)
      counterObserver.unobserve(el)
    }
  })
}, { threshold: 0.5 })

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el))

/* ==========================================================================
   GALLERY LIGHTBOX
   ========================================================================== */

const lightbox = document.getElementById('lightbox')
const lightboxImg = document.getElementById('lightboxImg')
const lightboxClose = document.getElementById('lightboxClose')

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    lightboxImg.src = item.dataset.img
    lightbox.classList.add('active')
    document.body.style.overflow = 'hidden'
  })
})

const closeLightbox = () => {
  lightbox.classList.remove('active')
  document.body.style.overflow = ''
}

lightboxClose.addEventListener('click', closeLightbox)
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox() })
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox() })

/* ==========================================================================
   TESTIMONIALS CAROUSEL
   ========================================================================== */

const track = document.getElementById('testimonialsTrack')
const dots = document.getElementById('testDots')
const prevBtn = document.getElementById('testPrev')
const nextBtn = document.getElementById('testNext')
let testIndex = 0
let testInterval

const goToTest = (i) => {
  testIndex = (i + testimonials.length) % testimonials.length
  track.style.transform = `translateX(-${testIndex * 100}%)`
  dots.querySelectorAll('button').forEach((d, di) => d.classList.toggle('active', di === testIndex))
}

const startTestAutoplay = () => {
  clearInterval(testInterval)
  testInterval = setInterval(() => goToTest(testIndex + 1), 6000)
}

prevBtn.addEventListener('click', () => { goToTest(testIndex - 1); startTestAutoplay() })
nextBtn.addEventListener('click', () => { goToTest(testIndex + 1); startTestAutoplay() })
dots.querySelectorAll('button').forEach((d, di) => {
  d.addEventListener('click', () => { goToTest(di); startTestAutoplay() })
})

startTestAutoplay()

/* ==========================================================================
   BEFORE & AFTER SLIDER
   ========================================================================== */

const baContainer = document.getElementById('baContainer')
const baAfterWrap = document.getElementById('baAfterWrap')
const baHandle = document.getElementById('baHandle')
let baActive = false

const setBA = (clientX) => {
  const rect = baContainer.getBoundingClientRect()
  const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
  const pct = (x / rect.width) * 100
  baAfterWrap.style.width = pct + '%'
  baHandle.style.left = pct + '%'
}

baContainer.addEventListener('mousedown', (e) => { baActive = true; setBA(e.clientX) })
baContainer.addEventListener('touchstart', (e) => { baActive = true; setBA(e.touches[0].clientX) }, { passive: true })
document.addEventListener('mousemove', (e) => { if (baActive) setBA(e.clientX) })
document.addEventListener('touchmove', (e) => { if (baActive) setBA(e.touches[0].clientX) }, { passive: true })
document.addEventListener('mouseup', () => { baActive = false })
document.addEventListener('touchend', () => { baActive = false })

/* ==========================================================================
   FAQ ACCORDION
   ========================================================================== */

document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q')
  const a = item.querySelector('.faq-a')
  q.addEventListener('click', () => {
    const isOpen = item.classList.contains('open')
    document.querySelectorAll('.faq-item').forEach(other => {
      other.classList.remove('open')
      other.querySelector('.faq-a').style.maxHeight = null
    })
    if (!isOpen) {
      item.classList.add('open')
      a.style.maxHeight = a.scrollHeight + 'px'
    }
  })
})

/* ==========================================================================
BOOKING FORM
========================================================================== */

const bookingForm = document.getElementById('bookingForm')
const formSuccess = document.getElementById('formSuccess')

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault()
  const data = new FormData(bookingForm)
  const name = data.get('name')
  const phone = data.get('phone')
  const service = data.get('service')
  const date = data.get('date')
  const notes = data.get('notes')

  const waText = `New Appointment Request%0A%0AName: ${name}%0APhone: ${phone}%0AService: ${service}%0APreferred Date: ${date}%0ANotes: ${notes || 'None'}`
  window.open(`https://wa.me/${WHATSAPP}?text=${waText}`, '_blank')

  bookingForm.style.display = 'none'
  formSuccess.classList.add('show')
})

/* ==========================================================================
   NEWSLETTER
   ========================================================================== */

document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault()
  const input = e.target.querySelector('input')
  input.value = ''
  const btn = e.target.querySelector('button')
  const original = btn.innerHTML
  btn.innerHTML = icons.check
  setTimeout(() => { btn.innerHTML = original }, 2000)
})

/* ==========================================================================
   SMOOTH SCROLL OFFSET (native scroll-padding handles it, but ensure for nav clicks)
   ========================================================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href')
    if (href === '#' || href.length < 2) return
    const target = document.querySelector(href)
    if (target) {
      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  })
})
