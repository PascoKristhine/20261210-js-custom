
const btnOpen = document.querySelector("#menu-open");
const btnClose = document.querySelector("#menu-close");
const menuPanel = document.querySelector(".drawer-panel");
const backdrop = document.querySelector("#drawer-backdrop");
const drawerLinks = document.querySelectorAll(".drawer-link");

function openDrawer() {
  menuPanel.classList.add("panel-open");
  backdrop.classList.add("is-open");
}

function closeDrawer() {
  menuPanel.classList.remove("panel-open");
  backdrop.classList.remove("is-open");
}

btnOpen.addEventListener("click", openDrawer);
btnClose.addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);

drawerLinks.forEach((link) => {
  link.addEventListener("click", closeDrawer);
});


const header = document.querySelector("#header");
const menuContainer = document.querySelector(".menu-container");
const magicLine = document.querySelector(".magic-line");
const topNavLinks = [
  document.querySelector(".menu > li:nth-child(1) > a"),
  document.querySelector(".menu > li:nth-child(2) > a"),
  document.querySelector(".menu > li:nth-child(3) > a")
];
const scrollPoints = document.querySelectorAll(".scroll-point");

let sectionOffsets = [];

function updateSectionOffsets() {
  const headerHeight = header.offsetHeight;
  sectionOffsets = [];
  scrollPoints.forEach((section) => {
    const offset = section.offsetTop - headerHeight - 40;
    sectionOffsets.push(offset);
  });
}

function moveMagicLine(targetLink) {
  if (!targetLink || !menuContainer || window.innerWidth <= 768) {
    magicLine.style.width = "0px";
    return;
  }
  const targetRect = targetLink.getBoundingClientRect();
  const menuRect = menuContainer.getBoundingClientRect();
  const left = targetRect.left - menuRect.left;
  const width = targetRect.width;

  magicLine.style.left = `${left}px`;
  magicLine.style.width = `${width}px`;
}

function setCurrentMenu() {
  if (sectionOffsets.length === 0) return;
  const scroll = window.scrollY || window.pageYOffset;
  let currentIndex = 0;

  for (let i = 0; i < sectionOffsets.length; i++) {
    const nextOffset = sectionOffsets[i + 1] ?? Number.MAX_SAFE_INTEGER;
    if (scroll >= sectionOffsets[i] && scroll < nextOffset) {
      currentIndex = i;
      break;
    }
  }

  moveMagicLine(topNavLinks[currentIndex]);
}

window.addEventListener("resize", () => {
  updateSectionOffsets();
  setCurrentMenu();
});

window.addEventListener("scroll", setCurrentMenu, { passive: true });

window.addEventListener("load", () => {
  updateSectionOffsets();
  setCurrentMenu();
});


const dropdownItems = document.querySelectorAll(".menu li:has(> .sub-menu)");

dropdownItems.forEach((item) => {
  const triggerLink = item.querySelector(":scope > a");
  const subMenu = item.querySelector(":scope > .sub-menu");

  if (triggerLink && subMenu) {
    triggerLink.addEventListener("click", (e) => {
      e.preventDefault();
      subMenu.classList.toggle("active");
    });
  }
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".menu li:has(> .sub-menu)")) {
    document.querySelectorAll(".sub-menu.active").forEach((openSub) => {
      openSub.classList.remove("active");
    });
  }
});