//SELECTORS
const step9 = document.querySelector(".step-9");
const icons = step9.querySelectorAll(".icon");
const title = step9.querySelector(".icon-title");

window.addEventListener("load", () => {
  icons[0].style.opacity = "1";
})

icons.forEach((icon, index) => {
  icon.addEventListener("mouseover", () => {
    icons.forEach(element => {
      element.style.opacity = "0.5";
    });
    icon.style.opacity = "1";

    if (index == 0) {
      title.textContent = "Produção Fotográfica"
    } else if (index == 1) {
      title.textContent = "Gestão de tráfego"
    } else if (index == 2) {
      title.textContent = "Desenvolvimento"
    } else if (index == 3) {
      title.textContent = "Otimização para mecanismos de busca"
    } else if (index == 4) {
      title.textContent = "Redação"
    }
  });
})


//Animations

let astronauta = document.querySelector(".astronauta-whale");

if (window.innerWidth < 1024) {
  var tl1 = gsap.timeline({
    scrollTrigger: {
      trigger: ".whale-box",
      pin: false,
      scrub: 1,
      start: "top top",
      end: "+=1100"
    }
  })
} else {
  var tl1 = gsap.timeline({
    scrollTrigger: {
      trigger: ".step-8",
      pin: false,
      scrub: 1,
      start: "top top",
      end: "+=600"
    }
  })
}

const baloonpath = document.querySelector(".baloon-path");

tl1.fromTo(".astronauta-baloon",
  {
    scale: 0
  },
  {
    motionPath: {
      path: baloonpath,
      align: baloonpath,
      alignOrigin: [0.5, 0.5],
      autoRotate: -150
    },
    scale: 2.3
  });

mypath = document.querySelector(".myPath");

if (window.innerWidth < 1024) {
  var tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".whale-box",
      pin: false,
      scrub: 1,
      start: "top center",
      end: "+=1200"
    }
  })
} else {
  var tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".whale-box",
      pin: false,
      scrub: 1,
      start: "top center",
      end: "+=2000"
    }
  })
}

tl2.to(".astronauta-whale", {
  motionPath: {
    path: mypath,
    align: mypath,
    alignOrigin: [0.5, 0.5],
    autoRotate: true
  },
  transformOrigin: "50% 50%",
  duration: 5
});
