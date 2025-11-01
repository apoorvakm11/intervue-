// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle")
const nav = document.getElementById("nav")

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active")
  })
}

// Close menu when clicking on a nav link
const navLinks = document.querySelectorAll(".nav-link")
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    if (link.getAttribute("href") !== "#") {
      nav.classList.remove("active")
    }
  })
})

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".header")) {
    nav.classList.remove("active")
  }
})

// FAQ Toggle
function toggleFaq(header) {
  const faqItem = header.parentElement
  const isActive = faqItem.classList.contains("active")

  // Close all FAQs
  document.querySelectorAll(".faq-item").forEach((item) => {
    item.classList.remove("active")
  })

  // Open clicked FAQ if it wasn't already open
  if (!isActive) {
    faqItem.classList.add("active")
  }
}

// Close FAQ when clicking outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".faq-item")) {
    document.querySelectorAll(".faq-item").forEach((item) => {
      if (item.classList.contains("active") && !e.target.closest(".faq-header")) {
        item.classList.remove("active")
      }
    })
  }
})
