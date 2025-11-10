// Menu Toggle
const menuToggle = document.getElementById("menuToggle")
const sideMenu = document.getElementById("side-menu")
const overlay = document.getElementById("overlay")

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active")
  sideMenu.classList.toggle("open")
  overlay.classList.toggle("active")
})

overlay.addEventListener("click", () => {
  closeMenu()
})

function closeMenu() {
  menuToggle.classList.remove("active")
  sideMenu.classList.remove("open")
  overlay.classList.remove("active")
}

// Navigation
const navLinks = document.querySelectorAll("nav a, .cta-button")

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()
    const targetSection = link.getAttribute("data-section")

    // Hide all sections
    document.querySelectorAll("section").forEach((section) => {
      section.classList.remove("active")
    })

    // Show target section
    document.getElementById(targetSection).classList.add("active")

    // Close menu
    closeMenu()

    // Smooth scroll to top
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  })
})

// Product Filter
const filterButtons = document.querySelectorAll(".filter-btn")
const productCards = document.querySelectorAll(".product-card")

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Update active button
    filterButtons.forEach((btn) => btn.classList.remove("active"))
    button.classList.add("active")

    const filter = button.getAttribute("data-filter")

    // Filter products
    productCards.forEach((card) => {
      const category = card.getAttribute("data-category")

      if (filter === "all" || category === filter) {
        card.style.display = "block"
        card.style.animation = "fadeIn 0.5s ease"
      } else {
        card.style.display = "none"
      }
    })
  })
})

// Contact Form
const contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Get form values
  const name = contactForm.querySelector('input[type="text"]').value
  const email = contactForm.querySelector('input[type="email"]').value

  alert(`Grazie ${name}! Ti risponderemo presto all'indirizzo ${email} 🌿`)

  // Reset form
  contactForm.reset()
})
