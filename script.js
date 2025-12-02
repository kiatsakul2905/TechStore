document.addEventListener("DOMContentLoaded", () => {
  // Form validation
  const form = document.querySelector("form")

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault()

      const name = form.querySelector('input[type="text"]').value
      const email = form.querySelector('input[type="email"]').value
      const message = form.querySelector("textarea").value

      if (name && email && message) {
        const button = form.querySelector("button")
        const originalText = button.textContent
        button.textContent = "✓ ส่งสำเร็จ!"
        button.style.background = "linear-gradient(135deg, #28a745 0%, #20c997 100%)"

        setTimeout(() => {
          button.textContent = originalText
          button.style.background = ""
          form.reset()
        }, 2000)
      } else {
        alert("กรุณากรอกข้อมูลให้ครบทุกช่อง")
      }
    })
  }

  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('nav a[href^="#"]')

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href")

      if (targetId.startsWith("#") && targetId !== "#") {
        const targetSection = document.querySelector(targetId)

        if (targetSection) {
          e.preventDefault()
          targetSection.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })
        }
      }
    })
  })

  const scrollToTopBtn = document.getElementById("scrollToTop")

  if (scrollToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add("visible")
      } else {
        scrollToTopBtn.classList.remove("visible")
      }
    })

    scrollToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    })
  }

  // Scroll reveal animation
  const revealElements = document.querySelectorAll(".scroll-reveal")

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight

    revealElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top
      const revealPoint = 100

      if (elementTop < windowHeight - revealPoint) {
        element.classList.add("active")
      }
    })
  }

  window.addEventListener("scroll", revealOnScroll)
  revealOnScroll() // Initial check

  // Counter animation
  const counters = document.querySelectorAll(".stat-number")
  let counterAnimated = false

  const animateCounters = () => {
    if (counterAnimated) return

    const statsSection = document.querySelector(".stats")
    if (!statsSection) return

    const statsSectionTop = statsSection.getBoundingClientRect().top
    const windowHeight = window.innerHeight

    if (statsSectionTop < windowHeight - 100) {
      counterAnimated = true

      counters.forEach((counter) => {
        const target = Number.parseInt(counter.getAttribute("data-target"))
        const duration = 2000
        const increment = target / (duration / 16)
        let current = 0

        const updateCounter = () => {
          current += increment
          if (current < target) {
            counter.textContent = Math.floor(current).toLocaleString()
            requestAnimationFrame(updateCounter)
          } else {
            counter.textContent = target.toLocaleString()
          }
        }

        updateCounter()
      })
    }
  }

  window.addEventListener("scroll", animateCounters)
  animateCounters() // Initial check

  // Product card click handling
  const productCards = document.querySelectorAll(".product-card")

  productCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      if (!e.target.classList.contains("product-link")) {
        const link = card.querySelector(".product-link")
        if (link) {
          link.click()
        }
      }
    })
  })

  // Buy button click handlers
  const buyButtons = document.querySelectorAll(".buy-button")

  buyButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const originalText = this.textContent
      this.textContent = "✓ เพิ่มลงตะกร้า!"
      this.style.background = "linear-gradient(135deg, #28a745 0%, #20c997 100%)"

      setTimeout(() => {
        this.textContent = originalText
        this.style.background = ""
      }, 2000)
    })
  })

  // Navigation item hover effects
  const navItems = document.querySelectorAll("nav ul li a")

  navItems.forEach((item) => {
    item.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-2px)"
    })

    item.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)"
    })
  })

  console.log("[v0] Website animations loaded successfully")
})
