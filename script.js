/**
 * vCard StarWood - Bilingual Digital Business Card Engine
 * Supports: Arabic (RTL) / English (LTR), dynamic data.json, QR generation & vCard download.
 */

// Embedded default data (ensures immediate local functionality without HTTP server)
const FALLBACK_DATA = {
  personal: {
    name_ar: "محمد الأحمد",
    name_en: "Mohammed Al-Ahmad",
    title_ar: "مستشار تطوير أعمال",
    title_en: "Business Development Consultant",
    company_ar: "شركة ستاروود للأعمال",
    company_en: "StarWood Business Co.",
    bio_ar: "مختص في إدارة الأعمال والشراكات الاستراتيجية وتقديم حلول التطوير التجاري والتقني.",
    bio_en: "Specialist in business management, strategic partnerships, and commercial solutions."
  },
  contact: {
    phone: "+966501234567",
    whatsapp: "966501234567",
    email: "info@starwood.com",
    website: "https://starwood.com"
  },
  location: {
    name_ar: "طريق الملك فهد، الرياض، المملكة العربية السعودية",
    name_en: "King Fahd Road, Riyadh, Saudi Arabia",
    map_url: "https://maps.google.com/?q=Riyadh"
  },
  commercial_registration: {
    number: "1010894562",
    label_ar: "السجل التجاري",
    label_en: "Commercial Registration",
    issue_date_ar: "الرياض - موثق ومعتمد",
    issue_date_en: "Riyadh - Verified & Certified",
    image: "commercial-registration.png"
  },
  social: {
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com"
  }
};

// UI Translations Dictionary
const TRANSLATIONS = {
  ar: {
    langBtn: "English",
    qrTopBtn: "رمز الـ QR",
    chatBtn: "محادثة واتساب مباشرة",
    chatBadge: "دردشة 💬",
    emailBtn: "إرسال بريد إلكتروني",
    emailBadge: "مراسلة ✉️",
    callBtn: "اتصال هاتفي",
    vcardBtn: "حفظ في جهات الاتصال (Add Contact)",
    locationBtn: "الموقع على الخريطة",
    locationBadge: "خرائط جوجل 📍",
    qrTitle: "امسح رمز QR للحفظ المباشر",
    qrHint: "وجّه كاميرا هاتفك لحفظ جهة الاتصال أو فتح البطاقة",
    crTitle: "السجل التجاري المعتمد",
    crVerified: "موثق ومعتمد ✓",
    footerText: "بطاقة عمل رقمية تفاعلية",
    modalClose: "إغلاق",
    waGreeting: "السلام عليكم، تواصلت معك من خلال بطاقتك الرقمية."
  },
  en: {
    langBtn: "العربية",
    qrTopBtn: "QR Code",
    chatBtn: "Direct WhatsApp Chat",
    chatBadge: "Chat 💬",
    emailBtn: "Send an Email",
    emailBadge: "Email ✉️",
    callBtn: "Direct Phone Call",
    vcardBtn: "Save to Contacts (Add Contact)",
    locationBtn: "Location on Map",
    locationBadge: "Google Maps 📍",
    qrTitle: "Scan QR Code to Save Contact",
    qrHint: "Point your camera to save contact or open card",
    crTitle: "Commercial Registration",
    crVerified: "Verified & Certified ✓",
    footerText: "Interactive Digital Business Card",
    modalClose: "Close",
    waGreeting: "Hello, I am contacting you through your digital business card."
  }
};

let currentLang = 'ar';
let cardData = FALLBACK_DATA;
let qrInstance = null;

// Initialize App
async function initApp() {
  await loadData();
  applyLanguage(currentLang);
  initQrCode();
}

// Load data.json with fallback
async function loadData() {
  try {
    const res = await fetch('data.json');
    if (res.ok) {
      cardData = await res.json();
    }
  } catch (err) {
    console.info("Using embedded default data (running in local file mode)");
  }
}

// Toggle Language between AR and EN
function toggleLanguage() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  applyLanguage(currentLang);
}

// Apply Selected Language and Update DOM
function applyLanguage(lang) {
  const isAr = lang === 'ar';
  const t = TRANSLATIONS[lang];
  const p = cardData.personal;
  const c = cardData.contact;
  const loc = cardData.location;
  const cr = cardData.commercial_registration;

  // Direction & Title
  document.documentElement.lang = lang;
  document.body.dir = isAr ? 'rtl' : 'ltr';
  document.title = (isAr ? p.name_ar : p.name_en) + " - " + (isAr ? p.title_ar : p.title_en);

  // Top Buttons
  document.getElementById('lang-btn-text').textContent = t.langBtn;
  document.getElementById('qr-top-text').textContent = t.qrTopBtn;

  // Profile Information
  const displayName = isAr ? p.name_ar : p.name_en;
  document.getElementById('profile-name').textContent = displayName;
  document.getElementById('profile-title').textContent = isAr ? p.title_ar : p.title_en;
  document.getElementById('profile-company').textContent = isAr ? p.company_ar : p.company_en;
  document.getElementById('profile-bio').textContent = isAr ? p.bio_ar : p.bio_en;
  document.getElementById('avatar-fallback').textContent = displayName.trim().charAt(0) || '★';

  // Action Buttons Text & Badges
  document.getElementById('chat-btn-text').textContent = t.chatBtn;
  document.getElementById('chat-badge').textContent = t.chatBadge;
  document.getElementById('email-btn-text').textContent = t.emailBtn;
  document.getElementById('email-badge').textContent = t.emailBadge;
  document.getElementById('call-btn-text').textContent = t.callBtn;
  document.getElementById('vcard-btn-text').textContent = t.vcardBtn;
  document.getElementById('location-btn-text').textContent = t.locationBtn;
  document.getElementById('location-badge').textContent = t.locationBadge;

  // Action Buttons URLs
  const cleanPhone = c.whatsapp ? c.whatsapp.replace(/[^0-9]/g, '') : c.phone.replace(/[^0-9]/g, '');
  document.getElementById('btn-whatsapp').href = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(t.waGreeting)}`;
  document.getElementById('btn-email').href = `mailto:${c.email}?subject=${encodeURIComponent(displayName)}`;
  document.getElementById('btn-phone').href = `tel:${c.phone}`;
  document.getElementById('phone-number-display').textContent = c.phone;
  document.getElementById('btn-location').href = loc.map_url;

  // Commercial Registration
  document.getElementById('cr-label').textContent = isAr ? cr.label_ar : cr.label_en;
  document.getElementById('cr-number').textContent = cr.number;
  document.getElementById('cr-tag').textContent = t.crVerified;

  // QR & Footer Text
  document.getElementById('qr-title').textContent = t.qrTitle;
  document.getElementById('qr-hint').textContent = t.qrHint;
  document.getElementById('footer-text').textContent = t.footerText;
  document.getElementById('modal-close-btn').textContent = t.modalClose;
}

// Generate QR Code pointing to this web card or direct vCard
function initQrCode() {
  const qrContainer = document.getElementById('qrcode');
  qrContainer.innerHTML = '';

  // Use current URL if hosted, or vCard string if running offline
  const qrText = (window.location.protocol.startsWith('http')) 
    ? window.location.href 
    : generateVCardText();

  qrInstance = new QRCode(qrContainer, {
    text: qrText,
    width: 160,
    height: 160,
    colorDark: "#0f172a",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.M
  });
}

// Generate Standard vCard String
function generateVCardText() {
  const isAr = currentLang === 'ar';
  const p = cardData.personal;
  const c = cardData.contact;
  const loc = cardData.location;
  const name = isAr ? p.name_ar : p.name_en;
  const title = isAr ? p.title_ar : p.title_en;
  const company = isAr ? p.company_ar : p.company_en;
  const cleanPhone = c.whatsapp ? c.whatsapp.replace(/[^0-9]/g, '') : c.phone.replace(/[^0-9]/g, '');

  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN;CHARSET=UTF-8:${name}`,
    `N;CHARSET=UTF-8:${name};;;;`,
    `TITLE;CHARSET=UTF-8:${title}`,
    `ORG;CHARSET=UTF-8:${company}`,
    `TEL;TYPE=CELL,VOICE:${c.phone}`,
    `EMAIL;TYPE=WORK,INTERNET:${c.email}`,
    `URL;TYPE=WORK:${c.website || window.location.href}`,
    `ADR;TYPE=WORK;CHARSET=UTF-8:;;${isAr ? loc.name_ar : loc.name_en};;;;`,
    `NOTE;CHARSET=UTF-8:WhatsApp: https://wa.me/${cleanPhone}`,
    'END:VCARD'
  ].join('\r\n');
}

// Download vCard File (.vcf)
function downloadVCard() {
  const vcard = generateVCardText();
  const isAr = currentLang === 'ar';
  const filename = (isAr ? cardData.personal.name_ar : cardData.personal.name_en).replace(/\s+/g, '_') + '.vcf';

  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

// Modal Toggle
function openCrModal() {
  document.getElementById('cr-modal').classList.add('active');
}
function closeCrModal() {
  document.getElementById('cr-modal').classList.remove('active');
}

function scrollToQr() {
  document.getElementById('qr-section').scrollIntoView({ behavior: 'smooth' });
}

// Event Listeners
window.addEventListener('DOMContentLoaded', initApp);
