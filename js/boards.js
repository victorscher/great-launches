if (window.innerWidth < 1024) {
  var boardTl1 = gsap.timeline({
    scrollTrigger: {
      trigger: '.boards',
      pin: false,
      scrub: 1,
      start: 'top top',
      end: '+=400',
    },
  });

  var boardTl2 = gsap.timeline({
    scrollTrigger: {
      trigger: '.step-3',
      pin: false,
      scrub: 1,
      start: '90% top',
      end: '+=600',
    },
  });

  boardTl1.fromTo(
    '.board-1',
    {
      x: 0,
      y: 0,
      rotate: -23,
    },
    {
      x: -500,
      y: 500,
      rotate: 360,
    },
  );

  boardTl2.fromTo(
    '.board-2',
    {
      x: 0,
      y: 0,
      rotate: 23,
    },
    {
      x: 500,
      y: 500,
      rotate: -360,
    },
  );
} else {
  var boardTl1 = gsap.timeline({
    scrollTrigger: {
      trigger: '.boards',
      pin: false,
      scrub: 1,
      start: '600% top',
      end: '+=90%',
    },
  });

  var boardTl2 = gsap.timeline({
    scrollTrigger: {
      trigger: '.step-3',
      pin: false,
      scrub: 1,
      start: '100% top',
      end: '+=80%',
      // markers: { startColor: 'green', endColor: 'red', fontSize: '12px' },
    },
  });

  boardTl1.fromTo(
    '.board-1',
    {
      x: 0,
      y: 0,
      rotate: -23,
    },
    {
      x: -1500,
      y: 1200,
      rotate: 360,
    },
  );

  boardTl2.fromTo(
    '.board-2',
    {
      x: 0,
      y: 0,
      rotate: 23,
    },
    {
      x: 1500,
      y: 1200,
      rotate: -360,
    },
  );
}
