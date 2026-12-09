const backgrounds = document.querySelectorAll(".asteroids-bg");

if (window.innerWidth < 1024) {
  var scene1 = gsap.timeline({
    scrollTrigger: {
      trigger: ".step-10",
      pin: false,
      scrub: 1,
      start: "top top",
      end: `+=${pageHeight}`
    }
  });

  scene1.to('.asteroids-bg', {
    y: -700
  })
} else {
  var scene1 = gsap.timeline({
    scrollTrigger: {
      trigger: ".step-10",
      pin: false,
      scrub: 1,
      start: "top top",
      end: `+=${pageHeight}`
    }
  });

  scene1.to('.asteroids-bg', {
    y: -1500
  })
}

