const html = document.querySelector('html');
let pageHeight = html.getClientRects()[0].height;

window.onload = () => {
  setTimeout(() => {
    scrollTo(0, html.getClientRects()[0].height);
  }, 300);
}