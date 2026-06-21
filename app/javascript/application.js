import "@hotwired/turbo-rails"
import "controllers"

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".eye-btn")
  if (!btn) return

  const field = btn.closest("div").querySelector(".password-field")
  if (!field) return

  const mask = field.querySelector(".mask")
  const password = field.dataset.password
  const visible = field.dataset.visible === "true"

  if (!password) return

  mask.textContent = visible
    ? "••••••••••••••"
    : password

  field.dataset.visible = (!visible).toString()
})

document.addEventListener("click", async (e) => {
  const btn = e.target.closest(".copy-btn")
  if (!btn) return

  const text = btn.dataset.password
  if (!text) return

  try {
    await navigator.clipboard.writeText(text)
    showToast("Copied!", "✔")
  } catch (err) {
    showToast("Failed", "✖")
  }
})

function showToast(message, icon) {
  const toast = document.getElementById("toast")
  const text = document.getElementById("toast-text")
  const ic = document.getElementById("toast-icon")

  if (!toast || !text || !ic) return

  text.textContent = message
  ic.textContent = icon

  toast.classList.remove("opacity-0", "translate-y-4")
  toast.classList.add("opacity-100", "translate-y-0")

  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-4")
    toast.classList.remove("opacity-100", "translate-y-0")
  }, 1200)
}

document.addEventListener("input", (e) => {
  if (e.target.id !== "search") return

  const query = e.target.value.toLowerCase().trim()
  const cards = document.querySelectorAll(".password-card")

  cards.forEach((card) => {
    const text = card.innerText.toLowerCase()

    card.style.display = text.includes(query) ? "" : "none"
  })
})

function openModal() {
  const modal = document.getElementById("addPasswordModal")
  modal.classList.remove("hidden")
  modal.classList.add("flex")
}

function closeModal() {
  const modal = document.getElementById("addPasswordModal")
  modal.classList.add("hidden")
  modal.classList.remove("flex")
}

document.addEventListener("turbo:load", () => {
  const modal = document.getElementById("addPasswordModal")

  if (modal && window.location.pathname === "/passwords") {
    modal.classList.add("hidden")
    modal.classList.remove("flex")
  }
})

document.addEventListener("click", function (event) {
  document.querySelectorAll("details[data-dropdown]").forEach((dropdown) => {
    if (!dropdown.contains(event.target)) {
      dropdown.removeAttribute("open");
    }
  });
});
