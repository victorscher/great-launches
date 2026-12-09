//SELECTORS
const step6 = document.querySelector(".step-6");
const cards = step6.querySelectorAll(".card");
const next = step6.querySelector(".next-box");
const prev = step6.querySelector(".prev-box");

//COUNTERS
let curPosition = 0;

//EVENT LISTENERS

if (window.innerWidth < 1024) {
  window.addEventListener("load", position);
} else {
  window.addEventListener("load", positionDesktop);
}

if (window.innerWidth < 1024) {
  next.addEventListener("click", swipeNext);
  prev.addEventListener("click", swipePrev);
} else {
  next.addEventListener("click", SwipeNextDesktop);
  prev.addEventListener("click", SwipePrevDesktop);
}


swipedetect(step6, function (swipedir) {
  if (swipedir == 'left') {
    swipeNext();
  } else if (swipedir == 'right') {
    swipePrev();
  } else if (swipedir == 'up') {
    console.log("up");
  } else if (swipedir == 'down') {
    console.log("down");
  }
});

//FUNCTIONS

function position() {
  cards.forEach((card, index) => {
    if (index == curPosition) {
      card.style.transform = "translateX(0)";
    } else if (index > curPosition) {
      card.style.transform = "translateX(100%)";
    } else if (index < curPosition) {
      card.style.transform = "translateX(-100%)";
    }
  });

  cards.forEach(card => {
    card.style.transition = "all 1s ease"
  });
}

function positionDesktop() {
  cards.forEach((item, index) => {
    item.style.transform = `translateX(${index * 100}%)`
  });

  cards.forEach(card => {
    card.style.transition = "all 1s ease"
  });
}

function swipeNext() {
  if (curPosition < 4) {
    cards[curPosition].style.transform = "translateX(-100%)";
    cards[curPosition + 1].style.transform = "translateX(0)";
    curPosition++;
  }
}

function swipePrev() {
  if (curPosition > 0) {
    cards[curPosition].style.transform = "translateX(100%)";
    cards[curPosition - 1].style.transform = "translateX(0)";
    curPosition--;
  }
}

function SwipeNextDesktop() {
  if (curPosition < 3) {
    curPosition++;
    cards.forEach((item, index) => {
      item.style.transform = `translateX(${(index - curPosition) * 100}%)`
    });
  }
}

function SwipePrevDesktop() {
  if (curPosition > 0) {
    curPosition--;
    cards.forEach((item, index) => {
      item.style.transform = `translateX(${(index - curPosition) * 100}%)`
    });
  }
}

function swipedetect(el, callback) {
  var touchsurface = el,
    swipedir,
    startX,
    startY,
    distX,
    distY,
    threshold = 75, //required min distance traveled to be considered swipe
    restraint = 200, // maximum distance allowed at the same time in perpendicular direction
    allowedTime = 500, // maximum time allowed to travel that distance
    elapsedTime,
    startTime,
    handleswipe = callback || function (swipedir) { }

  touchsurface.addEventListener('touchstart', function (e) {
    var touchobj = e.changedTouches[0]
    swipedir = 'none'
    dist = 0
    startX = touchobj.pageX
    startY = touchobj.pageY
    startTime = new Date().getTime() // record time when finger first makes contact with surface
  }, false)

  touchsurface.addEventListener('touchend', function (e) {
    var touchobj = e.changedTouches[0]
    distX = touchobj.pageX - startX // get horizontal dist traveled by finger while in contact with surface
    distY = touchobj.pageY - startY // get vertical dist traveled by finger while in contact with surface
    elapsedTime = new Date().getTime() - startTime // get time elapsed
    if (elapsedTime <= allowedTime) { // first condition for awipe met
      if (Math.abs(distX) >= threshold && Math.abs(distY) <= restraint) { // 2nd condition for horizontal swipe met
        swipedir = (distX < 0) ? 'left' : 'right' // if dist traveled is negative, it indicates left swipe
      }
      else if (Math.abs(distY) >= threshold && Math.abs(distX) <= restraint) { // 2nd condition for vertical swipe met
        swipedir = (distY < 0) ? 'up' : 'down' // if dist traveled is negative, it indicates up swipe
      }
    }
    handleswipe(swipedir);
  }, false)
}