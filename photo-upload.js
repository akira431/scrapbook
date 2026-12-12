/* ============================================================== */
/* PHOTO UPLOAD PROGRAM (INDEPENDENT FROM INSTAGRAM LINK)         */
/* ============================================================== */

/**
 * Reads an image file from an <input type="file"> event as a Data URL.
 */
function readImageFileAsDataUrl(event, onLoaded) {
    const input = event && event.target;
    const file = input && input.files && input.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        if (typeof showToast === 'function') {
            showToast('⚠️ Pilih file gambar yang valid.');
        }
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        onLoaded(e.target.result, file);
    };
    reader.readAsDataURL(file);
}

/**
 * Triggers a hidden file input element by its ID.
 */
function triggerPhotoUpload(inputId, event) {
    if (event) event.stopPropagation();
    const input = document.getElementById(inputId);
    if (input) input.click();
}

/**
 * Updates a Polaroid image element from a file input event.
 */
function handlePhotoUpload(event, targetImgId) {
    readImageFileAsDataUrl(event, function (dataUrl) {
        const imgEl = document.getElementById(targetImgId);
        if (!imgEl) return;

        imgEl.src = dataUrl;
        if (typeof showToast === 'function') {
            const handle = (typeof INSTAGRAM_CONFIG !== 'undefined' && INSTAGRAM_CONFIG.username)
                ? INSTAGRAM_CONFIG.username
                : '@akiramv_a';
            showToast(`📸 Foto Polaroid berhasil diganti! Klik fotonya untuk buka ${handle}`);
        }
    });
}

/**
 * Updates the Club ID Card avatar image from a file input event.
 */
function handleIdPhotoUpload(event) {
    readImageFileAsDataUrl(event, function (dataUrl) {
        const avatarEl = document.getElementById('idCardAvatar');
        if (!avatarEl) return;

        avatarEl.src = dataUrl;
        if (typeof showToast === 'function') {
            showToast('🪪 Foto ID Card diperbarui!');
        }
    });
}
