// Import necessary libraries
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import lucide from "lucide"

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide icons
  lucide.createIcons()

  // GSAP Timeline for page load animations
  const tl = gsap.timeline()

  // Header animation
  tl.from(".header-section", {
    duration: 0.8,
    y: -50,
    opacity: 0,
    ease: "power2.out",
  })

    // Profile card animation
    .from(
      ".profile-card",
      {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: "power2.out",
      },
      "-=0.4",
    )

    // Stats grid animation
    .from(
      ".stat-card",
      {
        duration: 0.6,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: "power2.out",
      },
      "-=0.4",
    )

    // Skills and goals animation
    .from(
      ".skills-card, .goals-card",
      {
        duration: 0.8,
        x: -30,
        opacity: 0,
        stagger: 0.2,
        ease: "power2.out",
      },
      "-=0.4",
    )

    // Projects animation
    .from(
      ".projects-card",
      {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: "power2.out",
      },
      "-=0.4",
    )

    // Interests animation
    .from(
      ".interests-card",
      {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: "power2.out",
      },
      "-=0.4",
    )

  // Animate progress bars after page load
  setTimeout(() => {
    animateProgressBars()
  }, 1000)

  // Hover animations for cards
  const cards = document.querySelectorAll(".card")
  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      gsap.to(card, {
        duration: 0.3,
        y: -5,
        boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
        ease: "power2.out",
      })
    })

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        duration: 0.3,
        y: 0,
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        ease: "power2.out",
      })
    })
  })

  // Button hover animations
  const buttons = document.querySelectorAll(".btn")
  buttons.forEach((button) => {
    button.addEventListener("mouseenter", () => {
      gsap.to(button, {
        duration: 0.2,
        scale: 1.05,
        ease: "power2.out",
      })
    })

    button.addEventListener("mouseleave", () => {
      gsap.to(button, {
        duration: 0.2,
        scale: 1,
        ease: "power2.out",
      })
    })
  })

  // Project item hover animations
  const projectItems = document.querySelectorAll(".project-item")
  projectItems.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      gsap.to(item, {
        duration: 0.3,
        y: -3,
        borderColor: "rgba(220, 38, 38, 0.5)",
        ease: "power2.out",
      })
    })

    item.addEventListener("mouseleave", () => {
      gsap.to(item, {
        duration: 0.3,
        y: 0,
        borderColor: "var(--border)",
        ease: "power2.out",
      })
    })
  })

  // Interest item animations
  const interestItems = document.querySelectorAll(".interest-item")
  interestItems.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      gsap.to(item.querySelector(".interest-icon"), {
        duration: 0.3,
        scale: 1.2,
        rotation: 5,
        ease: "power2.out",
      })
    })

    item.addEventListener("mouseleave", () => {
      gsap.to(item.querySelector(".interest-icon"), {
        duration: 0.3,
        scale: 1,
        rotation: 0,
        ease: "power2.out",
      })
    })
  })

  // Scroll-triggered animations
  gsap.registerPlugin(ScrollTrigger)

  // Animate elements on scroll
  gsap.utils.toArray(".card").forEach((card) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
      duration: 0.6,
      y: 30,
      opacity: 0,
      ease: "power2.out",
    })
  })
})

// Function to animate progress bars
function animateProgressBars() {
  const progressBars = document.querySelectorAll(".progress-fill")

  progressBars.forEach((bar) => {
    const progress = bar.getAttribute("data-progress")

    gsap.to(bar, {
      duration: 1.5,
      width: `${progress}%`,
      ease: "power2.out",
      delay: Math.random() * 0.3, // Random delay for staggered effect
    })
  })
}

// Typing animation for the welcome text
function typeWriter(element, text, speed = 100) {
  let i = 0
  element.innerHTML = ""

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i)
      i++
      setTimeout(type, speed)
    }
  }

  type()
}

// Add floating animation to avatar
gsap.to(".avatar", {
  duration: 3,
  y: -10,
  ease: "power2.inOut",
  yoyo: true,
  repeat: -1,
})

// Add pulse animation to goal dots
gsap.to(".goal-dot", {
  duration: 2,
  scale: 1.2,
  ease: "power2.inOut",
  yoyo: true,
  repeat: -1,
  stagger: 0.2,
})

// Parallax effect for background elements
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const parallaxElements = document.querySelectorAll(".card")

  parallaxElements.forEach((element, index) => {
    const speed = 0.5 + index * 0.1
    const yPos = -(scrolled * speed)
    gsap.set(element, { y: yPos })
  })
})

// Add click animations for interactive elements
document.addEventListener("click", (e) => {
  if (e.target.matches(".btn, .badge, .tech-badge")) {
    gsap.to(e.target, {
      duration: 0.1,
      scale: 0.95,
      yoyo: true,
      repeat: 1,
      ease: "power2.inOut",
    })
  }
})

// Loading screen animation (optional)
window.addEventListener("load", () => {
  gsap.to(".dashboard-container", {
    duration: 0.5,
    opacity: 1,
    ease: "power2.out",
  })
})
