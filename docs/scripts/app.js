
const toggleThemeBtns = document.querySelectorAll(".toggle-theme");

if (localStorage.theme === "dark") {
    document.documentElement.classList.add("dark");
} else {
    document.documentElement.classList.remove("dark");
}

toggleThemeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        const isDark = document.documentElement.classList.toggle("dark");

        localStorage.setItem("theme", isDark ? "dark" : "light");
    });
});


// const menuToggle = document.querySelector("#menu-toggle");
// const menuClose = document.querySelector(".menu-close");
// const mobileMenu = document.querySelector("#mobile-menu");
// const menuOverlay = document.querySelector("#overlay");

// function openMenu() {
//     mobileMenu.classList.remove("translate-x-full");
//     mobileMenu.classList.add("translate-x-0");

//     menuOverlay.classList.remove("invisible", "opacity-0");
//     menuOverlay.classList.add("visible", "opacity-100");

//     document.body.classList.add("overflow-hidden");
// }

// function closeMenu() {
//     mobileMenu.classList.add("translate-x-full");
//     mobileMenu.classList.remove("translate-x-0");

//     menuOverlay.classList.add("invisible", "opacity-0");
//     menuOverlay.classList.remove("visible", "opacity-100");

//     document.body.classList.remove("overflow-hidden");
// }


// document.querySelectorAll(".shop-toggle").forEach((button) => {
//     button.addEventListener("click", () => {
//         const submenu = button.nextElementSibling;
//         const arrow = button.querySelector(".shop-arrow");

//         submenu.classList.toggle("hidden");
//         arrow.classList.toggle("rotate-180");
//     });
// });


// menuToggle.addEventListener("click", openMenu);
// menuClose.addEventListener("click", closeMenu);
// menuOverlay.addEventListener("click", closeMenu);


const menuToggle = document.querySelector("#menu-toggle");
const menuClose = document.querySelector(".menu-close");
const mobileMenu = document.querySelector("#mobile-menu");

const cartSidebar = document.querySelector("#cart-sidebar");
const cartClose = document.querySelector(".cart-close");
const cartToggles = document.querySelectorAll(".cart-toggle");

const overlay = document.querySelector("#overlay");

// نمایش overlay مشترک
function showOverlay() {
  overlay.classList.remove("invisible", "opacity-0");
  overlay.classList.add("visible", "opacity-100");
  document.body.classList.add("overflow-hidden");
}

document.querySelectorAll(".shop-toggle").forEach((button) => {
        button.addEventListener("click", () => {
            const submenu = button.nextElementSibling;
            const arrow = button.querySelector(".shop-arrow");
    
            submenu.classList.toggle("hidden");
            arrow.classList.toggle("rotate-180");
        });
    });

// مخفی کردن overlay مشترک
function hideOverlay() {
  overlay.classList.add("invisible", "opacity-0");
  overlay.classList.remove("visible", "opacity-100");
  document.body.classList.remove("overflow-hidden");
}

// باز کردن منوی موبایل
function openMenu() {
  // بستن سبد خرید بدون مخفی کردن overlay
  cartSidebar.classList.add("-translate-x-full");
  cartSidebar.classList.remove("translate-x-0");

  mobileMenu.classList.remove("translate-x-full");
  mobileMenu.classList.add("translate-x-0");

  showOverlay();
}

// بستن منوی موبایل
function closeMenu() {
  mobileMenu.classList.add("translate-x-full");
  mobileMenu.classList.remove("translate-x-0");

  hideOverlay();
}

// باز کردن سبد خرید
function openCart() {
  // بستن منو بدون مخفی کردن overlay
  mobileMenu.classList.add("translate-x-full");
  mobileMenu.classList.remove("translate-x-0");

  cartSidebar.classList.remove("-translate-x-full");
  cartSidebar.classList.add("translate-x-0");

  showOverlay();
}

// بستن سبد خرید
function closeCart() {
  cartSidebar.classList.add("-translate-x-full");
  cartSidebar.classList.remove("translate-x-0");

  hideOverlay();
}

// رویدادهای منوی موبایل
menuToggle.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);

// رویدادهای سبد خرید
cartToggles.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    openCart();
  });
});

cartClose.addEventListener("click", closeCart);

// کلیک روی فضای تاریک، هر دو پنل را می‌بندد
overlay.addEventListener("click", () => {
  mobileMenu.classList.add("translate-x-full");
  mobileMenu.classList.remove("translate-x-0");

  cartSidebar.classList.add("-translate-x-full");
  cartSidebar.classList.remove("translate-x-0");

  hideOverlay();
});

