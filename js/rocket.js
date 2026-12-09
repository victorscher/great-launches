const rocketPath = document.querySelector('.rocket-path');
const rocketPathDesk = document.querySelector('.rocket-path-desk');
const rocketPath2 = document.querySelector('.rocket-path-2');
const rocketPath2Desk = document.querySelector('.rocket-path-2-desk');
const rocket = document.querySelector('.rocket');
const rocket2 = document.querySelector('.rocket-2');

if (window.innerWidth < 376) {
  var rocketTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.trigger',
      pin: false,
      scrub: 1,
      start: 'top top',
      end: `+=4200`,
    },
  });

  rocketTl.fromTo(
    '.rocket',
    {
      scale: '0.5',
    },
    {
      motionPath: {
        path: rocketPath,
        align: rocketPath,
        alignOrigin: [0.5, 0.5],
        autoRotate: -90,
      },
      transformOrigin: '50% 50%',
      scale: '1',
    },
  );
} else if (window.innerWidth < 768) {
  var rocketTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.trigger',
      pin: false,
      scrub: 1,
      start: 'top top',
      end: `+=3790`,
    },
  });

  rocketTl.fromTo(
    '.rocket',
    {
      scale: '0.5',
    },
    {
      motionPath: {
        path: rocketPath,
        align: rocketPath,
        alignOrigin: [0.5, 0.5],
        autoRotate: -90,
      },
      transformOrigin: '50% 50%',
      scale: '1',
    },
  );
} else if (window.innerWidth < 1024) {
  var rocketTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.trigger',
      pin: false,
      scrub: 1,
      start: 'top top',
      end: `+=3200`,
    },
  });

  rocketTl.fromTo(
    '.rocket',
    {
      scale: '0.5',
    },
    {
      motionPath: {
        path: rocketPath,
        align: rocketPath,
        alignOrigin: [0.5, 0.5],
        autoRotate: -90,
      },
      transformOrigin: '50% 50%',
      scale: '1',
    },
  );
} else if (window.innerWidth < 1920 && window.innerWidth <= 720) {
  var rocketTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.trigger',
      pin: false,
      scrub: 1,
      start: 'top top',
      end: `+=4260`,
      // markers: { startColor: "green", endColor: "red", fontSize: "12px" }
    },
  });

  rocketTl.fromTo(
    '.rocket',
    {
      scale: '0.5',
    },
    {
      motionPath: {
        path: rocketPathDesk,
        align: rocketPathDesk,
        alignOrigin: [0.5, 0.5],
        autoRotate: -90,
      },
      transformOrigin: '50% 50%',
      scale: '1',
    },
  );
} else if (window.innerWidth < 1920 && window.innerWidth > 720) {
  var rocketTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.trigger',
      pin: false,
      scrub: 1,
      start: 'top top',
      end: `+=4750`,
      // markers: { startColor: "green", endColor: "red", fontSize: "12px" }
    },
  });

  rocketTl.fromTo(
    '.rocket',
    {
      scale: '0.5',
    },
    {
      motionPath: {
        path: rocketPathDesk,
        align: rocketPathDesk,
        alignOrigin: [0.5, 0.5],
        autoRotate: -90,
      },
      transformOrigin: '50% 50%',
      scale: '1',
    },
  );
} else if (window.innerWidth >= 1920) {
  var rocketTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.trigger',
      pin: false,
      scrub: 1,
      start: 'top top',
      end: `+=6250`,
    },
  });

  rocketTl.fromTo(
    '.rocket',
    {
      scale: '0.5',
    },
    {
      motionPath: {
        path: rocketPathDesk,
        align: rocketPathDesk,
        alignOrigin: [0.5, 0.5],
        autoRotate: -90,
      },
      transformOrigin: '50% 50%',
      scale: '1',
    },
  );
}

if (window.innerWidth < 768) {
  var rocketTl2 = gsap.timeline({
    scrollTrigger: {
      trigger: '.trigger-2',
      pin: false,
      scrub: 1,
      start: 'top top',
      end: `+=3400`,
    },
  });

  rocketTl2.fromTo(
    '.rocket-2',
    {
      scale: '0.2',
    },
    {
      motionPath: {
        path: rocketPath2,
        align: rocketPath2,
        alignOrigin: [0.5, 0.5],
        autoRotate: -90,
      },
      transformOrigin: '50% 50%',
      scale: '0.8',
    },
  );
} else if (window.innerWidth < 1024) {
  var rocketTl2 = gsap.timeline({
    scrollTrigger: {
      trigger: '.trigger-2',
      pin: false,
      scrub: 1,
      start: 'top top',
      end: `+=3000`,
    },
  });

  rocketTl2.fromTo(
    '.rocket-2',
    {
      scale: '0.2',
    },
    {
      motionPath: {
        path: rocketPath2,
        align: rocketPath2,
        alignOrigin: [0.5, 0.5],
        autoRotate: -90,
      },
      transformOrigin: '50% 50%',
      scale: '0.8',
    },
  );
} else if (window.innerWidth < 1920) {
  var rocketTl2 = gsap.timeline({
    scrollTrigger: {
      trigger: '.trigger-2',
      pin: false,
      scrub: 1,
      start: 'top top',
      end: `+=3600`,
    },
  });

  rocketTl2.fromTo(
    '.rocket-2',
    {
      scale: '0.2',
    },
    {
      motionPath: {
        path: rocketPath2Desk,
        align: rocketPath2Desk,
        alignOrigin: [0.5, 0.5],
        autoRotate: -90,
      },
      transformOrigin: '50% 50%',
      scale: '0.8',
    },
  );
} else if (window.innerWidth >= 1920) {
  var rocketTl2 = gsap.timeline({
    scrollTrigger: {
      trigger: '.trigger-2',
      pin: false,
      scrub: 1,
      start: 'top top',
      end: `+=5200`,
    },
  });

  rocketTl2.fromTo(
    '.rocket-2',
    {
      scale: '0.2',
    },
    {
      motionPath: {
        path: rocketPath2Desk,
        align: rocketPath2Desk,
        alignOrigin: [0.5, 0.5],
        autoRotate: -90,
      },
      transformOrigin: '50% 50%',
      scale: '0.8',
    },
  );
}

let foguetes = [
  'assets/1x/foguete1.png',
  'assets/1x/foguete2.png',
  'assets/1x/foguete3.png',
  'assets/1x/foguete4.png',
];
let pos = 0;
setInterval(() => {
  if (pos < 4) {
    rocket.style.backgroundImage = `url(${foguetes[pos]})`;
    pos++;
  } else {
    pos = 0;
  }
}, 100);

let foguetes2 = [
  'assets/1x/foguete5.png',
  'assets/1x/foguete6.png',
  'assets/1x/foguete7.png',
  'assets/1x/foguete8.png',
];

let pos2 = 0;
setInterval(() => {
  if (pos2 < 4) {
    rocket2.style.backgroundImage = `url(${foguetes2[pos2]})`;
    pos2++;
  } else {
    pos2 = 0;
  }
}, 100);
