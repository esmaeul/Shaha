// Shaha El-Dligan - 2026 Interactive Digital Card Script

const DEFAULT_DATA = {
    School: 'Middle School In Khobar',
    name: 'شاهه الدليجان',
    nameEn: 'Shaha El-Dligan',
    title: 'Teacher',
    email: 'info@d.sa',
    website: '',
    whatsapp: '+966000000000',
    qrCode: 'qr-code.png',
    statusBadge: 'بطاقة موثقة',
    whatsappLabel: 'الواتساب',
    emailLabel: 'البريد الإلكتروني الرئيسي',
    websiteLabel: 'الموقع الإلكتروني',
    vcardBtnText: 'تحميل vCard',
    footer: 'شاهه الدليجان © 2026 | Shaha Digital Card'
};

let elements = { ...DEFAULT_DATA };

document.addEventListener('DOMContentLoaded', () => {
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

    fetch('data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`فشل في تحميل ملف JSON: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            applyCardData(data);
        })
        .catch(error => {
            console.warn('تم استخدام البيانات الافتراضية:', error);
            applyCardData(DEFAULT_DATA);
        });
});

function applyCardData(data) {
    elements = {
        School: data.School || data.company || DEFAULT_DATA.School,
        name: data.name || DEFAULT_DATA.name,
        nameEn: data.nameEn || DEFAULT_DATA.nameEn,
        title: data.title || DEFAULT_DATA.title,
        email: data.email !== undefined ? data.email : DEFAULT_DATA.email,
        website: data.website !== undefined ? data.website : DEFAULT_DATA.website,
        whatsapp: data.whatsapp !== undefined ? data.whatsapp : DEFAULT_DATA.whatsapp,
        qrCode: data.qrCode || '',
        statusBadge: data.statusBadge || DEFAULT_DATA.statusBadge,
        whatsappLabel: data.whatsappLabel || DEFAULT_DATA.whatsappLabel,
        emailLabel: data.emailLabel || DEFAULT_DATA.emailLabel,
        websiteLabel: data.websiteLabel || DEFAULT_DATA.websiteLabel,
        vcardBtnText: data.vcardBtnText || DEFAULT_DATA.vcardBtnText,
        footer: data.footer || DEFAULT_DATA.footer
    };

    // Update Header & Labels
    updateTextContent('company', elements.School);
    updateTextContent('name', elements.name);
    updateTextContent('title', elements.title);
    updateTextContent('footer-text', elements.footer);
    updateTextContent('status-text', elements.statusBadge);
    updateTextContent('label-whatsapp', elements.whatsappLabel);
    updateTextContent('label-email', elements.emailLabel);
    updateTextContent('label-website', elements.websiteLabel);
    updateTextContent('vcard-btn-text', elements.vcardBtnText);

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

// Helper function to update text safely
function updateTextContent(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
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

        const rotateX = (-mouseY / (rect.height / 2)) * 2; // Smooth 2deg tilt
        const rotateY = (mouseX / (rect.width / 2)) * 2;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    container.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
}

// Save vCard Functionality for Shaha El-Dligan
window.downloadVCard = function () {
    const fullName = elements.name || 'شاهه الدليجان';
    const nameParts = fullName.trim().split(/\s+/);
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ');

    const vCardData = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N;CHARSET=UTF-8:${lastName};${firstName};;;`,
        `FN;CHARSET=UTF-8:${fullName}`,
        `ORG;CHARSET=UTF-8:${elements.School || 'Middle School In Khobar'}`,
        `TITLE;CHARSET=UTF-8:${elements.title || 'Teacher'}`,
        elements.email ? `EMAIL;TYPE=PREF,INTERNET:${elements.email}` : '',
        elements.whatsapp ? `TEL;TYPE=CELL,VOICE:${elements.whatsapp}` : '',
        elements.website ? `URL:${elements.website}` : '',
        'END:VCARD'
    ].filter(line => line).join('\r\n');

    const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeFileName = (elements.nameEn || elements.name || 'Shaha-El-Dligan').replace(/\s+/g, '-');
    link.download = `${safeFileName}.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`تم تحميل كارت ${fullName} (vCard) بنجاح!`, 'fa-address-card');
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
    let textToCopy = '';
    let label = '';

    switch (type) {
        case 'whatsapp-val':
            textToCopy = elements.whatsapp || '';
            label = 'رقم الواتساب';
            break;
        case 'email-val':
            textToCopy = elements.email || '';
            label = 'البريد الإلكتروني';
            break;
        case 'website-val':
            textToCopy = elements.website || '';
            label = 'رابط الموقع';
            break;
        default:
            textToCopy = '';
    }

    if (!textToCopy) return;

    navigator.clipboard.writeText(textToCopy)
        .then(() => {
            showToast(`تم نسخ ${label} بنجاح!`, 'fa-check');
        })
        .catch(err => {
            console.error('فشل النسخ: ', err);
            showToast('تعذر النسخ تلقائياً', 'fa-times');
        });
};

// Share Card
window.shareCard = function () {
    if (navigator.share) {
        navigator.share({
            title: `${elements.name} | ${elements.School}`,
            text: `${elements.title}`,
            url: window.location.href
        }).catch(() => console.log('Share canceled'));
    } else {
        navigator.clipboard.writeText(window.location.href).then(() => {
            showToast('تم نسخ رابط الكارت للحافظة!', 'fa-link');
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
