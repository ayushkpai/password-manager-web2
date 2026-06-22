import "@hotwired/turbo-rails"
import "controllers"

/* =========================
   EYE TOGGLE (SECURE FETCH VERSION)
========================= */
document.addEventListener("click", async (e) => {
  const btn = e.target.closest(".eye-btn")
  if (!btn) return

  const card = btn.closest(".password-card")
  const field = card?.querySelector(".password-field")
  const mask = field?.querySelector(".mask")

  if (!field || !mask) return

  const id = field.dataset.id
  const visible = field.dataset.visible === "true"

  // HIDE PASSWORD
  if (visible) {
    field.dataset.visible = "false"
    mask.textContent = "••••••••••••••"
    return
  }

  // SHOW PASSWORD (FETCH FROM SERVER)
  try {
    const res = await fetch(`/passwords/${id}/reveal`, {
      headers: { Accept: "application/json" }
    })

    if (!res.ok) throw new Error("Failed request")

    const data = await res.json()

    field.dataset.visible = "true"
    mask.textContent = data.password

  } catch (err) {
    console.error(err)
    showToast("Failed to reveal", "✖")
  }
})


/* =========================
   COPY PASSWORD (SAFE OPTION: ALSO FETCH-BASED)
========================= */
document.addEventListener("click", async (e) => {
  const btn = e.target.closest(".copy-btn")
  if (!btn) return

  const id = btn.dataset.id
  if (!id) return

  try {
    const res = await fetch(`/passwords/${id}/reveal`, {
      headers: { Accept: "application/json" }
    })

    if (!res.ok) throw new Error("Failed request")

    const data = await res.json()

    await navigator.clipboard.writeText(data.password)
    showToast("Copied!", "✔")

  } catch (err) {
    console.error(err)
    showToast("Failed", "✖")
  }
})


/* =========================
   TOAST
========================= */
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


/* =========================
   SEARCH FILTER
========================= */
document.addEventListener("input", (e) => {
  if (e.target.id !== "search") return

  const query = e.target.value.toLowerCase().trim()
  const cards = document.querySelectorAll(".password-card")

  cards.forEach((card) => {
    const text = card.innerText.toLowerCase()
    card.style.display = text.includes(query) ? "" : "none"
  })
})


/* =========================
   MODAL CONTROL
========================= */
window.openModal = function () {
  const modal = document.getElementById("addPasswordModal")
  if (!modal) return

  modal.classList.remove("hidden")
  modal.classList.add("flex")
}

window.closeModal = function () {
  const modal = document.getElementById("addPasswordModal")
  if (!modal) return

  modal.classList.add("hidden")
  modal.classList.remove("flex")
}


/* =========================
   TURBO RESET
========================= */
document.addEventListener("turbo:load", () => {
  const modal = document.getElementById("addPasswordModal")

  if (modal && window.location.pathname === "/passwords") {
    modal.classList.add("hidden")
    modal.classList.remove("flex")
  }
})


/* =========================
   CLOSE DROPDOWN ON OUTSIDE CLICK
========================= */
document.addEventListener("click", (event) => {
  document.querySelectorAll("details[data-dropdown]").forEach((dropdown) => {
    if (!dropdown.contains(event.target)) {
      dropdown.removeAttribute("open")
    }
  })
})
