// Shaha El-Dligan - 2026 Bilingual (AR/EN) Interactive Digital Card Script

const DEFAULT_DATA = {
    email: 't881826@estg.moe.gov.sa',
    email2: 'Shahaa2013@gmail.com',
    whatsapp: '+966507166103',
    instagram: '@shaha8805',
    telegram: 'https://t.me/+966507166103',
    qrCode: 'qr-code.png',
    ar: {
        pageTitle: 'شاهه الدليجان | البطاقة الرقمية',
        name: 'شاهه الدليجان',
        title: 'معلمة',
        School: 'المتوسطه الأولى تعليم كبيرات بالخبر',
        statusBadge: 'بطاقة موثقة',
        whatsappLabel: 'الواتساب',
        emailLabel: 'البريد الإلكتروني الرئيسي',
        email2Label: 'البريد الإلكتروني الثاني',
        instagramLabel: 'انستقرام',
        telegramLabel: 'تليجرام',
        vcardBtnText: 'تحميل vCard',
        footer: 'شاهه الدليجان © 2026 | البطاقة الرقمية'
    },
    en: {
        pageTitle: 'Shaha El-Dligan | Digital Card',
        name: 'Shaha El-Dligan',
        title: 'Teacher',
        School: 'The First Intermediate School for Adult Education in Al Khobar',
        statusBadge: 'Verified Card',
        whatsappLabel: 'WhatsApp',
        emailLabel: 'Primary Email',
        email2Label: 'Secondary Email',
        instagramLabel: 'Instagram',
        telegramLabel: 'Telegram',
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
        logoAlt: 'شعار شاهه الدليجان',
        quickEmail: 'البريد 1',
        quickEmailTitle: 'إرسال بريد رئيسي',
        quickEmail2: 'البريد 2',
        quickEmail2Title: 'إرسال بريد ثاني',
        quickWhatsapp: 'واتساب',
        quickWhatsappTitle: 'تواصل عبر الواتساب',
        quickInstagram: 'انستقرام',
        quickInstagramTitle: 'زيارة انستقرام',
        quickTelegram: 'تليجرام',
        quickTelegramTitle: 'تواصل عبر تليجرام',
        copyEmailTitle: 'نسخ البريد',
        copyEmail2Title: 'نسخ البريد الثاني',
        copyWhatsappTitle: 'نسخ الرقم',
        copyInstagramTitle: 'نسخ حساب انستقرام',
        copyTelegramTitle: 'نسخ حساب تليجرام',
        qrModalTitle: 'امسح الكود للتواصل',
        qrModalDesc: 'امسح الكاميرا للحصول على بيانات الاتصال فوراً',
        qrModalClose: 'إغلاق',
        qrImageAlt: 'رمز QR للتواصل',
        copyLabels: {
            'email-val': 'البريد الإلكتروني',
            'email2-val': 'البريد الإلكتروني الثاني',
            'whatsapp-val': 'رقم الواتساب',
            'instagram-val': 'حساب انستقرام',
            'telegram-val': 'حساب تليجرام'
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
        logoAlt: 'Shaha El-Dligan Logo',
        quickEmail: 'Email 1',
        quickEmailTitle: 'Send Primary Email',
        quickEmail2: 'Email 2',
        quickEmail2Title: 'Send Secondary Email',
        quickWhatsapp: 'WhatsApp',
        quickWhatsappTitle: 'Chat on WhatsApp',
        quickInstagram: 'Instagram',
        quickInstagramTitle: 'Visit Instagram',
        quickTelegram: 'Telegram',
        quickTelegramTitle: 'Chat on Telegram',
        copyEmailTitle: 'Copy Email',
        copyEmail2Title: 'Copy Secondary Email',
        copyWhatsappTitle: 'Copy Number',
        copyInstagramTitle: 'Copy Instagram Handle',
        copyTelegramTitle: 'Copy Telegram Handle',
        qrModalTitle: 'Scan to Connect',
        qrModalDesc: 'Scan with your camera to get contact details instantly',
        qrModalClose: 'Close',
        qrImageAlt: 'Contact QR Code',
        copyLabels: {
            'email-val': 'Email address',
            'email2-val': 'Secondary email address',
            'whatsapp-val': 'WhatsApp number',
            'instagram-val': 'Instagram account',
            'telegram-val': 'Telegram account'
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
        email2: data.email2 !== undefined ? data.email2 : DEFAULT_DATA.email2,
        whatsapp: data.whatsapp !== undefined ? data.whatsapp : DEFAULT_DATA.whatsapp,
        instagram: data.instagram !== undefined ? data.instagram : DEFAULT_DATA.instagram,
        telegram: data.telegram !== undefined ? data.telegram : DEFAULT_DATA.telegram,
        qrCode: data.qrCode !== undefined ? data.qrCode : DEFAULT_DATA.qrCode,
        ar: {
            ...DEFAULT_DATA.ar,
            ...(data.ar || {}),
            name: (data.ar && data.ar.name) || data.name || DEFAULT_DATA.ar.name,
            title: (data.ar && data.ar.title) || data.title || DEFAULT_DATA.ar.title,
            School: (data.ar && data.ar.School) || data.School || DEFAULT_DATA.ar.School
        },
        en: {
            ...DEFAULT_DATA.en,
            ...(data.en || {}),
            name: (data.en && data.en.name) || data.nameEn || DEFAULT_DATA.en.name,
            title: (data.en && data.en.title) || data.title || DEFAULT_DATA.en.title,
            School: (data.en && data.en.School) || data.School || DEFAULT_DATA.en.School
        }
    };
}

function buildSocialContact(rawValue, baseUrl) {
    const trimmed = (rawValue || '').trim();
    if (!trimmed) return { active: false, href: '', display: '' };

    if (/^https?:\/\//i.test(trimmed)) {
        let display = trimmed;
        try {
            const parsed = new URL(trimmed);
            const handle = parsed.pathname.replace(/^\/+|\/+$/g, '');
            if (handle && !handle.includes('/')) {
                display = handle.startsWith('+') ? handle : `@${handle}`;
            }
        } catch {
            // Keep raw URL as display if URL parsing fails
        }
        return { active: true, href: trimmed, display };
    }

    const handle = trimmed.replace(/^@+/, '');
    return {
        active: Boolean(handle),
        href: `${baseUrl}/${handle}`,
        display: `@${handle}`
    };
}

function updateChannel(quickId, cardId, valueId, href, displayText) {
    const isActive = Boolean(displayText && displayText.trim());
    const quickEl = document.getElementById(quickId);
    const cardEl = document.getElementById(cardId);
    const valueEl = document.getElementById(valueId);

    if (quickEl) {
        quickEl.style.display = isActive ? '' : 'none';
        if (isActive) quickEl.href = href;
    }
    if (cardEl) {
        cardEl.style.display = isActive ? '' : 'none';
    }
    if (valueEl && isActive) {
        valueEl.href = href;
        valueEl.textContent = displayText;
    }
}

function renderCard() {
    const langData = rawData[currentLang] || DEFAULT_DATA[currentLang];
    const ui = UI_STRINGS[currentLang] || UI_STRINGS.ar;

    // Document direction & language
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.title = langData.pageTitle;

    const instagramInfo = buildSocialContact(rawData.instagram, 'https://instagram.com');
    const telegramInfo = buildSocialContact(rawData.telegram, 'https://t.me');

    elements = {
        name: langData.name,
        title: langData.title,
        School: langData.School,
        email: (rawData.email || '').trim(),
        email2: (rawData.email2 || '').trim(),
        whatsapp: (rawData.whatsapp || '').trim(),
        instagram: instagramInfo.display,
        instagramHref: instagramInfo.href,
        telegram: telegramInfo.display,
        telegramHref: telegramInfo.href,
        qrCode: rawData.qrCode,
        statusBadge: langData.statusBadge,
        emailLabel: langData.emailLabel,
        email2Label: langData.email2Label,
        whatsappLabel: langData.whatsappLabel,
        instagramLabel: langData.instagramLabel,
        telegramLabel: langData.telegramLabel,
        vcardBtnText: langData.vcardBtnText,
        footer: langData.footer
    };

    // Update Profile (name -> title -> School) & Labels
    updateTextContent('name', elements.name);
    updateTextContent('title', elements.title);
    updateTextContent('company', elements.School);
    updateTextContent('footer-text', elements.footer);
    updateTextContent('status-text', elements.statusBadge);
    updateTextContent('label-email', elements.emailLabel);
    updateTextContent('label-email2', elements.email2Label);
    updateTextContent('label-whatsapp', elements.whatsappLabel);
    updateTextContent('label-instagram', elements.instagramLabel);
    updateTextContent('label-telegram', elements.telegramLabel);
    updateTextContent('vcard-btn-text', elements.vcardBtnText);

    // Update Static UI Strings & Tooltips
    updateTextContent('lang-btn-text', ui.langBtnText);
    setAttr('lang-btn', 'title', ui.langBtnTitle);
    setAttr('qr-btn', 'title', ui.qrBtnTitle);
    setAttr('share-btn', 'title', ui.shareBtnTitle);
    setAttr('theme-btn', 'title', ui.themeBtnTitle);
    setAttr('logo', 'alt', ui.logoAlt);

    updateTextContent('quick-email-text', ui.quickEmail);
    setAttr('quick-email', 'title', ui.quickEmailTitle);
    updateTextContent('quick-email2-text', ui.quickEmail2);
    setAttr('quick-email2', 'title', ui.quickEmail2Title);
    updateTextContent('quick-whatsapp-text', ui.quickWhatsapp);
    setAttr('quick-whatsapp', 'title', ui.quickWhatsappTitle);
    updateTextContent('quick-instagram-text', ui.quickInstagram);
    setAttr('quick-instagram', 'title', ui.quickInstagramTitle);
    updateTextContent('quick-telegram-text', ui.quickTelegram);
    setAttr('quick-telegram', 'title', ui.quickTelegramTitle);

    setAttr('copy-email-btn', 'title', ui.copyEmailTitle);
    setAttr('copy-email2-btn', 'title', ui.copyEmail2Title);
    setAttr('copy-whatsapp-btn', 'title', ui.copyWhatsappTitle);
    setAttr('copy-instagram-btn', 'title', ui.copyInstagramTitle);
    setAttr('copy-telegram-btn', 'title', ui.copyTelegramTitle);

    updateTextContent('qr-modal-title', ui.qrModalTitle);
    updateTextContent('qr-modal-desc', ui.qrModalDesc);
    updateTextContent('qr-modal-close-btn', ui.qrModalClose);
    setAttr('qr-image', 'alt', ui.qrImageAlt);

    // Format & bind contact channels (email -> email2 -> whatsapp -> instagram -> telegram)
    const cleanWhatsapp = elements.whatsapp.replace(/[^\d]/g, '');

    updateChannel('quick-email', 'email-card', 'email', `mailto:${elements.email}`, elements.email);
    updateChannel('quick-email2', 'email2-card', 'email2', `mailto:${elements.email2}`, elements.email2);
    updateChannel('quick-whatsapp', 'whatsapp-card', 'whatsapp', `https://wa.me/${cleanWhatsapp}`, elements.whatsapp);
    updateChannel('quick-instagram', 'instagram-card', 'instagram', elements.instagramHref, elements.instagram);
    updateChannel('quick-telegram', 'telegram-card', 'telegram', elements.telegramHref, elements.telegram);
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
        `TITLE;CHARSET=UTF-8:${elements.title}`,
        `ORG;CHARSET=UTF-8:${elements.School}`,
        elements.email ? `EMAIL;TYPE=PREF,INTERNET:${elements.email}` : '',
        elements.email2 ? `EMAIL;TYPE=INTERNET:${elements.email2}` : '',
        elements.whatsapp ? `TEL;TYPE=CELL,VOICE:${elements.whatsapp}` : '',
        elements.instagramHref ? `X-SOCIALPROFILE;TYPE=instagram:${elements.instagramHref}` : '',
        elements.telegramHref ? `X-SOCIALPROFILE;TYPE=telegram:${elements.telegramHref}` : '',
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
    const copyMap = {
        'email-val': elements.email,
        'email2-val': elements.email2,
        'whatsapp-val': elements.whatsapp,
        'instagram-val': elements.instagram,
        'telegram-val': elements.telegram
    };

    const textToCopy = copyMap[type] || '';
    const label = ui.copyLabels[type] || '';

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
