// Shaha El-Dligan - 2026 Bilingual (AR/EN) Interactive Digital Card Script

const DEFAULT_DATA = {
    email: 'info@d.sa',
    website: '',
    whatsapp: '+966000000000',
    qrCode: 'qr-code.png',
    ar: {
        pageTitle: 'شاهه الدليجان | البطاقة الرقمية',
        School: 'مدرسة متوسطة بالخبر',
        name: 'شاهه الدليجان',
        title: 'معلمة',
        statusBadge: 'بطاقة موثقة',
        whatsappLabel: 'الواتساب',
        emailLabel: 'البريد الإلكتروني الرئيسي',
        websiteLabel: 'الموقع الإلكتروني',
        vcardBtnText: 'تحميل vCard',
        footer: 'شاهه الدليجان © 2026 | البطاقة الرقمية'
    },
    en: {
        pageTitle: 'Shaha El-Dligan | Digital Card',
        School: 'Middle School In Khobar',
        name: 'Shaha El-Dligan',
        title: 'Teacher',
        statusBadge: 'Verified Card',
        whatsappLabel: 'WhatsApp',
        emailLabel: 'Primary Email',
        websiteLabel: 'Website',
        vcardBtnText: 'Save vCard',
        footer: 'Shaha El-Dligan © 2026 | Digital Card'
    }
};

const UI_STRINGS = {
    ar: {
        langBtnText: 'EN',
        langBtnTitle: 'Switch to English',
        qrBtnTitle: 'رمز QR',
        shareBtnTitle: 'مشاركة الكارت',
        themeBtnTitle: 'تغيير المظهر',
        logoAriaLabel: 'شعار شاهه الدليجان SH',
        quickWhatsapp: 'واتساب',
        quickWhatsappTitle: 'تواصل عبر الواتساب',
        quickEmail: 'البريد',
        quickEmailTitle: 'إرسال بريد',
        quickWebsite: 'الموقع',
        quickWebsiteTitle: 'زيارة الموقع',
        copyEmailTitle: 'نسخ البريد',
        copyWebsiteTitle: 'نسخ الرابط',
        copyWhatsappTitle: 'نسخ الرقم',
        qrModalTitle: 'امسح الكود للتواصل',
        qrModalDesc: 'امسح الكاميرا للحصول على بيانات الاتصال فوراً',
        qrModalClose: 'إغلاق',
        qrImageAlt: 'رمز QR للتواصل',
        copyLabels: {
            'whatsapp-val': 'رقم الواتساب',
            'email-val': 'البريد الإلكتروني',
            'website-val': 'رابط الموقع'
        },
        copySuccess: (label) => `تم نسخ ${label} بنجاح!`,
        copyError: 'تعذر النسخ تلقائياً',
        shareCopied: 'تم نسخ رابط الكارت للحافظة!',
        vcardSuccess: (name) => `تم تحميل كارت ${name} (vCard) بنجاح!`
    },
    en: {
        langBtnText: 'AR',
        langBtnTitle: 'التبديل للعربية',
        qrBtnTitle: 'QR Code',
        shareBtnTitle: 'Share Card',
        themeBtnTitle: 'Toggle Theme',
        logoAriaLabel: 'Shaha El-Dligan SH Logo',
        quickWhatsapp: 'WhatsApp',
        quickWhatsappTitle: 'Chat on WhatsApp',
        quickEmail: 'Email',
        quickEmailTitle: 'Send Email',
        quickWebsite: 'Website',
        quickWebsiteTitle: 'Visit Website',
        copyEmailTitle: 'Copy Email',
        copyWebsiteTitle: 'Copy URL',
        copyWhatsappTitle: 'Copy Number',
        qrModalTitle: 'Scan to Connect',
        qrModalDesc: 'Scan with your camera to get contact details instantly',
        qrModalClose: 'Close',
        qrImageAlt: 'Contact QR Code',
        copyLabels: {
            'whatsapp-val': 'WhatsApp number',
            'email-val': 'Email address',
            'website-val': 'Website URL'
        },
        copySuccess: (label) => `${label} copied successfully!`,
        copyError: 'Failed to copy automatically',
        shareCopied: 'Card link copied to clipboard!',
        vcardSuccess: (name) => `${name} vCard downloaded successfully!`
    }
};

let rawData = structuredClone(DEFAULT_DATA);
let currentLang = 'ar';
let elements = {};

document.addEventListener('DOMContentLoaded', () => {
    // Determine initial language (?lang=en|ar or saved preference)
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    const savedLang = localStorage.getItem('shaha_lang');
    currentLang = (urlLang === 'en' || urlLang === 'ar')
        ? urlLang
        : (savedLang === 'en' ? 'en' : 'ar');

    // Check saved theme
    const savedTheme = localStorage.getItem('shaha_theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        const icon = document.getElementById('dark-mode-icon');
        if (icon) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }

    // Initialize 3D Parallax Tilt Effect
    init3DTilt();

    // Render defaults immediately, then load data.json
    renderCard();

    fetch('data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`فشل في تحميل ملف JSON: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            rawData = normalizeData(data);
            renderCard();
        })
        .catch(error => {
            console.warn('تم استخدام البيانات الافتراضية:', error);
            rawData = structuredClone(DEFAULT_DATA);
            renderCard();
        });
});

function normalizeData(data) {
    return {
        email: data.email !== undefined ? data.email : DEFAULT_DATA.email,
        website: data.website !== undefined ? data.website : DEFAULT_DATA.website,
        whatsapp: data.whatsapp !== undefined ? data.whatsapp : DEFAULT_DATA.whatsapp,
        qrCode: data.qrCode !== undefined ? data.qrCode : DEFAULT_DATA.qrCode,
        ar: {
            ...DEFAULT_DATA.ar,
            ...(data.ar || {}),
            School: (data.ar && data.ar.School) || data.School || DEFAULT_DATA.ar.School,
            name: (data.ar && data.ar.name) || data.name || DEFAULT_DATA.ar.name,
            title: (data.ar && data.ar.title) || data.title || DEFAULT_DATA.ar.title
        },
        en: {
            ...DEFAULT_DATA.en,
            ...(data.en || {}),
            School: (data.en && data.en.School) || data.School || DEFAULT_DATA.en.School,
            name: (data.en && data.en.name) || data.nameEn || DEFAULT_DATA.en.name,
            title: (data.en && data.en.title) || data.title || DEFAULT_DATA.en.title
        }
    };
}

function renderCard() {
    const langData = rawData[currentLang] || DEFAULT_DATA[currentLang];
    const ui = UI_STRINGS[currentLang] || UI_STRINGS.ar;

    // Document direction & language
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.title = langData.pageTitle;

    elements = {
        School: langData.School,
        name: langData.name,
        title: langData.title,
        email: rawData.email,
        website: rawData.website,
        whatsapp: rawData.whatsapp,
        qrCode: rawData.qrCode,
        statusBadge: langData.statusBadge,
        whatsappLabel: langData.whatsappLabel,
        emailLabel: langData.emailLabel,
        websiteLabel: langData.websiteLabel,
        vcardBtnText: langData.vcardBtnText,
        footer: langData.footer
    };

    // Update Profile & Labels
    updateTextContent('company', elements.School);
    updateTextContent('name', elements.name);
    updateTextContent('title', elements.title);
    updateTextContent('footer-text', elements.footer);
    updateTextContent('status-text', elements.statusBadge);
    updateTextContent('label-whatsapp', elements.whatsappLabel);
    updateTextContent('label-email', elements.emailLabel);
    updateTextContent('label-website', elements.websiteLabel);
    updateTextContent('vcard-btn-text', elements.vcardBtnText);

    // Update Static UI Strings & Tooltips
    updateTextContent('lang-btn-text', ui.langBtnText);
    setAttr('lang-btn', 'title', ui.langBtnTitle);
    setAttr('qr-btn', 'title', ui.qrBtnTitle);
    setAttr('share-btn', 'title', ui.shareBtnTitle);
    setAttr('theme-btn', 'title', ui.themeBtnTitle);
    setAttr('logo', 'aria-label', ui.logoAriaLabel);

    updateTextContent('quick-whatsapp-text', ui.quickWhatsapp);
    setAttr('quick-whatsapp', 'title', ui.quickWhatsappTitle);
    updateTextContent('quick-email-text', ui.quickEmail);
    setAttr('quick-email', 'title', ui.quickEmailTitle);
    updateTextContent('quick-website-text', ui.quickWebsite);
    setAttr('quick-website', 'title', ui.quickWebsiteTitle);

    setAttr('copy-email-btn', 'title', ui.copyEmailTitle);
    setAttr('copy-website-btn', 'title', ui.copyWebsiteTitle);
    setAttr('copy-whatsapp-btn', 'title', ui.copyWhatsappTitle);

    updateTextContent('qr-modal-title', ui.qrModalTitle);
    updateTextContent('qr-modal-desc', ui.qrModalDesc);
    updateTextContent('qr-modal-close-btn', ui.qrModalClose);
    setAttr('qr-image', 'alt', ui.qrImageAlt);

    // Clean WhatsApp Number
    const cleanWhatsapp = (elements.whatsapp || '').replace(/[^\d]/g, '');

    // Format Website URL to prevent 404 relative path error
    const rawWeb = (elements.website || '').trim();
    const webHref = rawWeb ? (/^https?:\/\//i.test(rawWeb) ? rawWeb : `https://${rawWeb}`) : '';

    // Quick Action Buttons & Detail Cards visibility
    const quickWhatsappEl = document.getElementById('quick-whatsapp');
    const whatsappCardEl = document.getElementById('whatsapp-card');
    const whatsappEl = document.getElementById('whatsapp');
    const hasWhatsapp = Boolean(elements.whatsapp && elements.whatsapp.trim());

    if (quickWhatsappEl) {
        quickWhatsappEl.style.display = hasWhatsapp ? '' : 'none';
        if (hasWhatsapp) quickWhatsappEl.href = `https://wa.me/${cleanWhatsapp}`;
    }
    if (whatsappCardEl) whatsappCardEl.style.display = hasWhatsapp ? '' : 'none';
    if (whatsappEl && hasWhatsapp) {
        whatsappEl.href = `https://wa.me/${cleanWhatsapp}`;
        whatsappEl.textContent = elements.whatsapp;
    }

    const quickEmailEl = document.getElementById('quick-email');
    const emailCardEl = document.getElementById('email-card');
    const emailEl = document.getElementById('email');
    const hasEmail = Boolean(elements.email && elements.email.trim());

    if (quickEmailEl) {
        quickEmailEl.style.display = hasEmail ? '' : 'none';
        if (hasEmail) quickEmailEl.href = `mailto:${elements.email}`;
    }
    if (emailCardEl) emailCardEl.style.display = hasEmail ? '' : 'none';
    if (emailEl && hasEmail) {
        emailEl.href = `mailto:${elements.email}`;
        emailEl.textContent = elements.email;
    }

    const quickWebsiteEl = document.getElementById('quick-website');
    const websiteCardEl = document.getElementById('website-card');
    const websiteEl = document.getElementById('website');
    const hasWebsite = Boolean(rawWeb);

    if (quickWebsiteEl) {
        quickWebsiteEl.style.display = hasWebsite ? '' : 'none';
        if (hasWebsite) quickWebsiteEl.href = webHref;
    }
    if (websiteCardEl) websiteCardEl.style.display = hasWebsite ? '' : 'none';
    if (websiteEl && hasWebsite) {
        websiteEl.href = webHref;
        websiteEl.textContent = rawWeb;
    }
}

// Language Toggle
window.toggleLanguage = function () {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('shaha_lang', currentLang);
    renderCard();
};

// Helper functions
function updateTextContent(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}

function setAttr(id, attr, value) {
    const el = document.getElementById(id);
    if (el) el.setAttribute(attr, value);
}

// 3D Parallax Tilt Effect
function init3DTilt() {
    const card = document.getElementById('card');
    const container = document.querySelector('.container');

    if (!card || !container) return;

    container.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const cardCenterY = rect.top + rect.height / 2;

        const mouseX = e.clientX - cardCenterX;
        const mouseY = e.clientY - cardCenterY;

        const rotateX = (-mouseY / (rect.height / 2)) * 2;
        const rotateY = (mouseX / (rect.width / 2)) * 2;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    container.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
}

// Save vCard Functionality
window.downloadVCard = function () {
    const ui = UI_STRINGS[currentLang] || UI_STRINGS.ar;
    const fullName = elements.name || rawData.en.name;
    const nameParts = fullName.trim().split(/\s+/);
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ');

    const vCardData = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N;CHARSET=UTF-8:${lastName};${firstName};;;`,
        `FN;CHARSET=UTF-8:${fullName}`,
        `ORG;CHARSET=UTF-8:${elements.School}`,
        `TITLE;CHARSET=UTF-8:${elements.title}`,
        elements.email ? `EMAIL;TYPE=PREF,INTERNET:${elements.email}` : '',
        elements.whatsapp ? `TEL;TYPE=CELL,VOICE:${elements.whatsapp}` : '',
        elements.website ? `URL:${elements.website}` : '',
        'END:VCARD'
    ].filter(line => line).join('\r\n');

    const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeFileName = (rawData.en.name || 'Shaha-El-Dligan').replace(/\s+/g, '-');
    link.download = `${safeFileName}.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(ui.vcardSuccess(fullName), 'fa-address-card');
};

// Theme Toggle
window.toggleDarkMode = function () {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');

    localStorage.setItem('shaha_theme', isLight ? 'light' : 'dark');

    const icon = document.getElementById('dark-mode-icon');
    if (icon) {
        if (isLight) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }
};

// Copy Text Helper with Toast Feedback
window.copyText = function (type) {
    const ui = UI_STRINGS[currentLang] || UI_STRINGS.ar;
    let textToCopy = '';
    const label = ui.copyLabels[type] || '';

    switch (type) {
        case 'whatsapp-val':
            textToCopy = elements.whatsapp || '';
            break;
        case 'email-val':
            textToCopy = elements.email || '';
            break;
        case 'website-val':
            textToCopy = elements.website || '';
            break;
        default:
            textToCopy = '';
    }

    if (!textToCopy) return;

    navigator.clipboard.writeText(textToCopy)
        .then(() => {
            showToast(ui.copySuccess(label), 'fa-check');
        })
        .catch(err => {
            console.error('Copy failed: ', err);
            showToast(ui.copyError, 'fa-times');
        });
};

// Share Card
window.shareCard = function () {
    const ui = UI_STRINGS[currentLang] || UI_STRINGS.ar;
    if (navigator.share) {
        navigator.share({
            title: `${elements.name} | ${elements.School}`,
            text: `${elements.title}`,
            url: window.location.href
        }).catch(() => console.log('Share canceled'));
    } else {
        navigator.clipboard.writeText(window.location.href).then(() => {
            showToast(ui.shareCopied, 'fa-link');
        });
    }
};

// QR Code Modal Handlers
window.openQRModal = function () {
    const modal = document.getElementById('qr-modal');
    const qrImg = document.getElementById('qr-image');

    if (qrImg) {
        if (elements.qrCode) {
            qrImg.src = elements.qrCode;
        } else {
            const currentUrl = window.location.href;
            qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(currentUrl)}`;
        }
    }

    if (modal) modal.classList.add('active');
};

window.closeQRModal = function (e) {
    if (e.target.id === 'qr-modal') {
        const modal = document.getElementById('qr-modal');
        if (modal) modal.classList.remove('active');
    }
};

window.closeQRModalDirect = function () {
    const modal = document.getElementById('qr-modal');
    if (modal) modal.classList.remove('active');
};

// Toast Notifications System
function showToast(message, iconClass = 'fa-check-circle') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas ${iconClass}"></i> <span>${message}</span>`;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        if (toast && toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 3000);
}
