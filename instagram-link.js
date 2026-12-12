/* ============================================================== */
/* INSTAGRAM LINK PROGRAM (INDEPENDENT FROM PHOTO UPLOAD)         */
/* ============================================================== */

const INSTAGRAM_CONFIG = {
    url: 'https://www.instagram.com/akiramv_a/',
    username: '@akiramv_a'
};

/**
 * Normalizes an Instagram URL and derives a display handle if omitted.
 */
function normalizeInstagramTarget(url, username) {
    const cleanUrl = (url || '').trim() || INSTAGRAM_CONFIG.url;
    let handle = (username || '').trim();

    if (!handle) {
        const match = cleanUrl.match(/instagram\.com\/([^/?#]+)/i);
        handle = match ? `@${match[1]}` : INSTAGRAM_CONFIG.username;
    } else if (!handle.startsWith('@')) {
        handle = `@${handle}`;
    }

    return { url: cleanUrl, username: handle };
}

/**
 * Applies the current Instagram link and handle to all marked elements.
 */
function applyInstagramLinks() {
    const linkEls = document.querySelectorAll('[data-ig-link]');
    linkEls.forEach((el) => {
        el.href = INSTAGRAM_CONFIG.url;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
        if (el.hasAttribute('data-ig-title')) {
            el.title = `Buka Instagram ${INSTAGRAM_CONFIG.username}`;
        }
    });

    const handleEls = document.querySelectorAll('[data-ig-handle]');
    handleEls.forEach((el) => {
        el.textContent = INSTAGRAM_CONFIG.username;
    });
}

/**
 * Updates the active Instagram link across the page.
 */
function setInstagramLink(url, username) {
    const normalized = normalizeInstagramTarget(url, username);
    INSTAGRAM_CONFIG.url = normalized.url;
    INSTAGRAM_CONFIG.username = normalized.username;
    applyInstagramLinks();

    if (typeof showToast === 'function') {
        showToast(`🔗 Link Instagram diperbarui ke ${INSTAGRAM_CONFIG.username}`);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyInstagramLinks);
} else {
    applyInstagramLinks();
}
