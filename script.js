const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const backToTop = document.querySelector(".back-to-top");
const counters = document.querySelectorAll(".counter");
const revealItems = document.querySelectorAll(".reveal");
const sections = document.querySelectorAll("main section[id], footer[id]");
const navAnchors = document.querySelectorAll(".nav-links a");
const filterButtons = document.querySelectorAll(".filter-btn");
const achievementCards = document.querySelectorAll(".achievement-card");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navAnchors.forEach((anchor) => {
  anchor.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const animateCounter = (counter) => {
  const target = Number(counter.dataset.target);
  const duration = target > 1000 ? 1400 : 950;
  const startTime = performance.now();

  const update = (currentTime) => {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(eased * target);
    counter.textContent = value.toLocaleString("en-IN");

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      counter.textContent = target.toLocaleString("en-IN");
    }
  };

  requestAnimationFrame(update);
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        entry.target.querySelectorAll(".counter").forEach((counter) => {
          if (!counter.dataset.done) {
            counter.dataset.done = "true";
            animateCounter(counter);
          }
        });

        if (entry.target.classList.contains("counter") && !entry.target.dataset.done) {
          entry.target.dataset.done = "true";
          animateCounter(entry.target);
        }
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));
counters.forEach((counter) => revealObserver.observe(counter));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    achievementCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

const setActiveNav = () => {
  const scrollPosition = window.scrollY + 120;
  let currentId = "";

  sections.forEach((section) => {
    if (section.offsetTop <= scrollPosition) {
      currentId = section.id;
    }
  });

  navAnchors.forEach((anchor) => {
    anchor.classList.toggle("active", anchor.getAttribute("href") === `#${currentId}`);
  });
};

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 700);
  setActiveNav();
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

setActiveNav();
