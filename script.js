/* ------------------------------
   NAVBAR + SIDEBAR INTERACTIONS
------------------------------ */

const switcher = document.querySelector(".switcher");
const navItems = document.querySelectorAll("#navLinks .nav__item");
const indicator = document.querySelector(".nav__indicator");

const mobileMenu = document.getElementById("mobileMenu");
const menuBtn = document.getElementById("menuBtn");
const mobileNavItems = document.querySelectorAll("#mobileMenu .nav__item");
const verticalIndicator = document.querySelector(".nav__indicator-vertical");

/* ---------- DESKTOP INDICATOR ---------- */

const trackPrevious = (el) => {
  const radios = el.querySelectorAll('input[type="radio"]');
  let previousValue = null;
  const initiallyChecked = el.querySelector('input[type="radio"]:checked');
  if (initiallyChecked) {
    previousValue = initiallyChecked.getAttribute("c-option");
    el.setAttribute("c-previous", previousValue);
  }

  radios.forEach((radio, index) => {
    radio.addEventListener("change", () => {
      if (radio.checked) {
        el.setAttribute("c-previous", previousValue ?? "");
        previousValue = radio.getAttribute("c-option");
        indicator.style.transform = `translateX(${index * 100}%)`;
      }
    });
  });
};

trackPrevious(switcher);

/* ---------- SMOOTH SCROLL (desktop + mobile) ---------- */

document.querySelectorAll(".nav__item").forEach((item) => {
  item.addEventListener("click", () => {
    const targetId = item.getAttribute("data-target");
    document.getElementById(targetId).scrollIntoView({ behavior: "smooth" });
  });
});

/* ---------- MOBILE INDICATOR (accurate position & size) ---------- */

const mobileContainer = mobileMenu;
const mobileItems = Array.from(mobileNavItems);

if (verticalIndicator && mobileContainer) {
  verticalIndicator.style.position = "absolute";
  verticalIndicator.style.left = "0";
  verticalIndicator.style.width = "100%";
  verticalIndicator.style.transition =
    "transform 0.35s cubic-bezier(.25,1,.5,1), height 0.25s";
}

function moveMobileIndicatorTo(index) {
  if (!verticalIndicator || !mobileContainer) return;
  const target = mobileItems[index];
  if (!target) return;

  const containerRect = mobileContainer.getBoundingClientRect();
  const itemRect = target.getBoundingClientRect();
  const offsetTop = itemRect.top - containerRect.top;
  const heightPx = Math.round(itemRect.height);

  verticalIndicator.style.height = `${heightPx}px`;
  verticalIndicator.style.transform = `translateY(${Math.round(offsetTop)}px)`;
}

function getActiveMobileIndex() {
  return mobileItems.findIndex((el) => {
    const input = el.querySelector('input[type="radio"]');
    return input && input.checked;
  });
}

function updateMobileIndicatorToActive() {
  requestAnimationFrame(() => {
    const idx = getActiveMobileIndex();
    if (idx >= 0) moveMobileIndicatorTo(idx);
  });
}

/* ---------- MENU BUTTON TOGGLE ---------- */

menuBtn.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("translate-x-0");
  menuBtn.classList.toggle("menu-open");
  setTimeout(updateMobileIndicatorToActive, 80);
});

/* ---------- MOBILE RADIO CHANGE ---------- */

mobileItems.forEach((item, idx) => {
  const radio = item.querySelector('input[type="radio"]');
  if (radio) {
    radio.addEventListener("change", () => {
      if (radio.checked) moveMobileIndicatorTo(idx);
    });
  }

  item.addEventListener("click", () => {
    moveMobileIndicatorTo(idx);
  });
});

/* ---------- INTERSECTION OBSERVER (for both desktop + mobile) ---------- */

const sections = document.querySelectorAll(".section");
const observerOptions = { root: null, threshold: 0.6 };

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = entry.target.id;

      // update desktop radio inputs
      document.querySelectorAll(`input[value="${id}"]`).forEach((input) => {
        input.checked = true;
      });

      // desktop horizontal indicator
      const index = Array.from(navItems).findIndex(
        (item) => item.getAttribute("data-target") === id
      );
      indicator.style.transform = `translateX(${index * 100}%)`;

      // update mobile indicator dynamically
      updateMobileIndicatorToActive();
    }
  });
}, observerOptions);

sections.forEach((section) => observer.observe(section));

/* ---------- AUTO-CLOSE SIDEBAR WHEN RESIZED TO DESKTOP ---------- */

window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) {
    mobileMenu.classList.remove("translate-x-0");
    mobileMenu.classList.add("translate-x-full");
    menuBtn.classList.remove("menu-open");
  } else {
    updateMobileIndicatorToActive();
  }
});

/* ---------- INITIAL INDICATOR SETUP ---------- */

updateMobileIndicatorToActive();

const parallaxImg = document.querySelector(".parallax-img");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const section = document.getElementById("about");
  const sectionTop = section.offsetTop;
  const sectionHeight = section.offsetHeight;

  // only apply parallax while in view
  if (
    scrollTop + window.innerHeight > sectionTop &&
    scrollTop < sectionTop + sectionHeight
  ) {
    const offset = (scrollTop - sectionTop) * 0.4; // adjust speed here (0.4 = slower)
    parallaxImg.style.transform = `translateY(${offset}px)`;
  }
});

const events = [
  {
    title: "Waste Workshop",
    desc: "Hands-on sessions to turn waste into something useful and creative. Learn, craft, and discover new perspectives on everyday waste.",
    img: "./img/a.png",
  },
  {
    title: "Clean-Up Day",
    desc: "Join us as we clean local areas and inspire collective action. A small step for a cleaner neighborhood — and a healthier planet.",
    img: "./img/b.png",
  },
  {
    title: "Community Talk",
    desc: "Open discussions about sustainable living and environmental awareness. A space to share stories, ideas, and inspiration for a better future.",
    img: "./img/c.png",
  },
  {
    title: "Swap & Share",
    desc: "Give old things a new home. Swap items, share stories, and support a circular lifestyle that benefits everyone.",
    img: "./img/d.png",
  },
];

const titleEl = document.getElementById("event-title");
const descEl = document.getElementById("event-desc");
const imgEl = document.getElementById("event-img");
const btns = document.querySelectorAll(".event-btn");

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const index = btn.getAttribute("data-index");

    // Update event content
    titleEl.textContent = events[index].title;
    descEl.textContent = events[index].desc;
    imgEl.src = events[index].img;

    // Reset all buttons
    btns.forEach((b) => {
      b.classList.remove("bg-[#2A4540]", "text-white", "w-16");
      b.classList.add("text-[#2A4540]", "w-12");
    });

    // Highlight active button
    btn.classList.add("bg-[#2A4540]", "text-white", "w-16");
    btn.classList.remove("w-12");
  });
});

const carousel = document.getElementById("carousel");
const items = document.querySelectorAll("#carousel > div");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const visibleItems = 3; // how many items shown at once
let index = 0;

function updateCarousel() {
  const itemWidth = items[0].clientWidth;
  carousel.style.transform = `translateX(-${index * itemWidth}px)`;
}

nextBtn.addEventListener("click", () => {
  if (index < items.length - visibleItems) {
    index++;
    updateCarousel();
  }
});

prevBtn.addEventListener("click", () => {
  if (index > 0) {
    index--;
    updateCarousel();
  }
});

window.addEventListener("resize", updateCarousel);
