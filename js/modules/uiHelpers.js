/**
 * Toast notifications helper
 */
export function showToast(message, type = "info") {
  const toast = document.getElementById("toastNotification");
  if (!toast) return;
  toast.textContent = message;
  toast.className = `toast-center show ${type}`;
  setTimeout(() => {
    toast.className = "toast-center";
  }, 3200);
}

/**
 * Modal open and close helpers
 */
export function openModal(modalEl) {
  if (modalEl) modalEl.classList.add("open");
}

export function closeModal(modalEl) {
  if (modalEl) modalEl.classList.remove("open");
}
