// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const mobileMenu = document.getElementById("mobileMenu")

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenuBtn.classList.toggle("active")
    mobileMenu.classList.toggle("active")
  })

  // Close mobile menu when clicking on a link
  const mobileNavLinks = mobileMenu.querySelectorAll(".nav-link")
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenuBtn.classList.remove("active")
      mobileMenu.classList.remove("active")
    })
  })
}

// Contact Form Submission
const contactForm = document.getElementById("contactForm")
if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault()

    const submitBtn = document.getElementById("submitBtn")
    const btnText = document.getElementById("btnText")
    const btnLoader = document.getElementById("btnLoader")
    const formSuccess = document.getElementById("formSuccess")
    const formError = document.getElementById("formError")

    // Get form data
    const formData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      message: document.getElementById("message").value,
    }

    // Show loading state
    submitBtn.disabled = true
    btnText.style.display = "none"
    btnLoader.style.display = "flex"
    formSuccess.style.display = "none"
    formError.style.display = "none"

    try {
      // Simulate form submission (replace with actual API call)
      // In a real implementation, you would send this to your backend
      console.log("[v0] Form data:", formData)

      // Create mailto link as fallback
      const subject = encodeURIComponent("Contato do site - " + formData.name)
      const body = encodeURIComponent(
        `Nome: ${formData.name}\n` +
          `Email: ${formData.email}\n` +
          `Telefone: ${formData.phone}\n\n` +
          `Mensagem:\n${formData.message}`,
      )
      const mailtoLink = `mailto:sac@kikitech.com.br?subject=${subject}&body=${body}`

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Open mailto link
      window.location.href = mailtoLink

      // Show success message
      formSuccess.style.display = "flex"
      contactForm.reset()
    } catch (error) {
      console.error("[v0] Error submitting form:", error)
      formError.style.display = "block"
    } finally {
      // Reset button state
      submitBtn.disabled = false
      btnText.style.display = "inline"
      btnLoader.style.display = "none"
    }
  })
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href !== "#" && href !== "#contato") {
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    }
  })
})
