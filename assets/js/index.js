// ^ Write your JavaScript code here
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll(".nav-links a");
let htmlEl = document.documentElement;
let themeToggle = document.getElementById("theme-toggle-button");
let scrollToTopBtn = document.getElementById("scroll-to-top");
let firstSection = sections[0];
let filterButtons = document.querySelectorAll(".portfolio-filter");
let portfolioItems = document.querySelectorAll(".portfolio-item");
let carousel = document.getElementById("testimonials-carousel");
let nextBtn = document.getElementById("next-testimonial");
let prevBtn = document.getElementById("prev-testimonial");
let indicators = document.querySelectorAll(".carousel-indicator");
let cards = document.querySelectorAll(".testimonial-card");
let currentIndex = 0; 
let settingstoggle = document.getElementById("settings-toggle");
let side_bar = document.getElementById("settings-sidebar");
let close_sidebar=document.getElementById("close-settings");
let overlay = document.getElementById("sidebar-overlay");
let fontButtons = document.querySelectorAll(".font-option");
let body = document.body;




let  savedFont = localStorage.getItem("site-font");

if (savedFont) {
  body.classList.add(`font-${savedFont}`);
}

if (localStorage.getItem("theme") === "dark") {
  htmlEl.classList.add("dark");
} else {
  htmlEl.classList.remove("dark");
}

function setActiveLink() {
  let current = "";

  sections.forEach(section => {
    let top = section.offsetTop - 150;
    let height = section.offsetHeight;

    if (
      window.scrollY >= top &&
      window.scrollY < top + height
    ) {
      current = section.id;
    }
  });

  navLinks.forEach(link => link.classList.remove("active"));

  if (!current) {
    navLinks[0].classList.add("active");
    return;
  }

  navLinks.forEach(link => {
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);



themeToggle.addEventListener("click", () => {
       theme() ;
});
function theme() {
  if (htmlEl.classList.contains("dark")) {
    htmlEl.classList.remove("dark");
    localStorage.setItem("theme", "light");
  } else {
    htmlEl.classList.add("dark");
    localStorage.setItem("theme", "dark");
  }
}

function toggleScrollBtnTop() {
  let lastSection = sections[sections.length - 1];
  let scrollY = window.scrollY;

  if (scrollY >= lastSection.offsetTop) {
    scrollToTopBtn.classList.remove("opacity-0", "invisible");
    scrollToTopBtn.classList.add("opacity-100", "visible");
  } else if (scrollY <= firstSection.offsetTop) {
    scrollToTopBtn.classList.remove("opacity-100", "visible");
    scrollToTopBtn.classList.add("opacity-0", "invisible");
  }
}

// عند الضغط على الزر → أول سكشن
scrollToTopBtn.addEventListener("click", () => {
  firstSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

// ===== Event Listeners =====
window.addEventListener("scroll", () => {
  setActiveLink();
  toggleScrollBtnTop();
});
window.addEventListener("load", () => {
  setActiveLink();
  toggleScrollBtnTop();
});


for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function() {
     getNavsandTabs(filterButtons[i])
  });
}
  function getNavsandTabs(buttionrequired) {
     let filter = buttionrequired.dataset.filter; // all, web, app, design, ecommerce

    // إزالة active من كل الأزرار
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
    }
    // إضافة active للزر الحالي
    buttionrequired.classList.add("active");
      for (let index = 0; index < portfolioItems.length; index++) {
     
      let category = portfolioItems[index].dataset.category;
      if (filter === "all" || filter === category) {
       portfolioItems[index].style.display = "block";
      } else {
        portfolioItems[index].style.display = "none";
      }
    }
  }




  function getCardWidth() {
  let card = cards[0];
  let style = window.getComputedStyle(card);
  let marginRight = parseFloat(style.marginRight);
  return card.offsetWidth + marginRight;
}

function updateCarousel() {
  let cardWidth = getCardWidth();
  carousel.style.transform ="translateX(-" + currentIndex * cardWidth + "px)";

   for (let i = 0; i < indicators.length; i++) {
    if (i === currentIndex) {
      indicators[i].classList.add("bg-accent");
      indicators[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
      indicators[i].setAttribute("aria-selected", "true");
    } else {
      indicators[i].classList.remove("bg-accent");
      indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
      indicators[i].setAttribute("aria-selected", "false");
    }
  }
}



function moveSlider(type) {
  if (type === "next") {
    currentIndex++;
    if (currentIndex >= indicators.length) {
      currentIndex = 0;
    }
  } else {
    currentIndex--;
    if (currentIndex < 0) {
      currentIndex = indicators.length - 1;
    }
  }
  updateCarousel();
}
nextBtn.addEventListener("click",() => {
  moveSlider("next");
});
prevBtn.addEventListener("click",() => {
  moveSlider("prev");
});

for (let i = 0; i < indicators.length; i++) {
  indicators[i].addEventListener("click", function () {
    currentIndex = i;
    updateCarousel();
  });
}
updateCarousel();

// window.addEventListener("resize", ()=> {
//   updateCarousel();
// });





settingstoggle.addEventListener('click',()=>
{
      side_bar.classList.remove("translate-x-full");
      side_bar.classList.add("translate-x-0");
      settingsSidebar.setAttribute("aria-hidden", "false");
      overlay.classList.remove("opacity-0", "pointer-events-none");
      overlay.classList.add("opacity-100");
      let sidebarWidth = side_bar.offsetWidth; 
      settingstoggle.style.transform=`translateX(${-sidebarWidth})`;

});

close_sidebar.addEventListener("click",()=>
{
     closeSidebar();
});
overlay.addEventListener("click",()=>{
  closeSidebar();
});
function closeSidebar() {
   side_bar.classList.add("translate-x-full");
   side_bar.classList.remove("translate-x-0");
   side_bar.setAttribute("aria-hidden", "true");
  overlay.classList.add("opacity-0", "pointer-events-none");
  overlay.classList.remove("opacity-100");
  
}
fontButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const font = btn.dataset.font; // alexandria | tajawal | cairo ممكن استخدم ال e.target بس دي اسهل وعندي -data

    /* شيل أي خط قديم */
    body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");

    /* حط الخط الجديد */
    body.classList.add(`font-${font}`);

    /* UI */
    fontButtons.forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-checked", "false");
    });

    btn.classList.add("active");
    btn.setAttribute("aria-checked", "true");

    /* حفظ (اختياري) */
    localStorage.setItem("site-font", font);
  });
});



const resetBtn = document.getElementById("reset-settings");

resetBtn.addEventListener("click", () => {
  /* 1. شيل كل كلاسّات الخطوط */
  body.classList.remove("font-alexandria", "font-cairo", "font-tajawal");

  /* 2. رجّع الخط الافتراضي */
  body.classList.add("font-tajawal");

  /* 3. UI: حدّث الأزرار */
  fontButtons.forEach(btn => {
    btn.classList.remove("active");
    btn.setAttribute("aria-checked", "false");

    if (btn.dataset.font === "tajawal") {
      btn.classList.add("active");
      btn.setAttribute("aria-checked", "true");
    }
  });

  /* 4. مسح الإعداد المحفوظ */
  localStorage.removeItem("site-font");
});





//     --color-primary: #ec4899; 
//     --color-secondary: #f97316;
//     --color-accent: #fb923c;
// }
// <style>
// :root {
//     --nav-height: 80px;
//     --mobile-menu-offset: 6rem;
//     --transition-fast: .25s;
//     --transition-normal: .3s;
//     --border-radius-sm: .5rem;
//     --border-radius-lg: .75rem;
//     --color-primary: #6366f1;
//     --color-secondary: #8b5cf6;
//     --color-accent: #a855f7;

