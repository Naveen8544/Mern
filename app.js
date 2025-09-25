const hamb = document.querySelector('header .nav-bar .nav-list .hamb');
const mobile_menu = document.querySelector('header .nav-bar .nav-list ul');
const header = document.querySelector('header.container');

hamb.addEventListener('click', () => {
    hamb.classList.toggle('active');
    mobile_menu.classList.toggle('active');
});

document.addEventListener('scroll', () => {
    var scroll_position = window.scrollY;
    if (scroll_position > 250) {
        header.style.backgroundColor = '#29323c';
    } else {
        header.style.backgroundColor = 'transparent';
    }
});

// Init controller
var controller = new ScrollMagic.Controller();

// Animate Hero Text
gsap.from("#one h1", {
  y: 50,
  opacity: 0,
  duration: 1,
  stagger: 0.3
});

// Services Section
new ScrollMagic.Scene({
  triggerElement: "#services",
  triggerHook: 0.8
})
.setTween(
  gsap.from("#services .service-item", {
    opacity: 0,
    y: 100,
    duration: 1,
    stagger: 0.2
  })
)
.addTo(controller);

// Projects Section
new ScrollMagic.Scene({
  triggerElement: "#projects",
  triggerHook: 0.8
})
.setTween(
  gsap.from("#projects .project-item", {
    opacity: 0,
    x: -100,
    duration: 1,
    stagger: 0.3
  })
)
.addTo(controller);

// About Section
new ScrollMagic.Scene({
  triggerElement: "#about",
  triggerHook: 0.8
})
.setTween(
  gsap.from("#about .about-item", {
    opacity: 0,
    y: 80,
    duration: 1
  })
)
.addTo(controller);

// Contact Section
new ScrollMagic.Scene({
  triggerElement: "#contact",
  triggerHook: 0.9
})
.setTween(
  gsap.from("#contact .contact-item", {
    opacity: 0,
    y: 60,
    duration: 1,
    stagger: 0.2
  })
)
.addTo(controller);
