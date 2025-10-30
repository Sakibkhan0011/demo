let cursor = document.querySelector(".cursor");
let cursorSm = document.querySelector(".cursorSm");

function customCursor(event){
    let top = event.pageY;
    let left = event.pageX;
    cursor.style.top = top + "px"
    cursor.style.left = left + "px"
    cursorSm.style.top = top + "px"
    cursorSm.style.left = left + "px"
}

window.addEventListener("mousemove",customCursor)



window.addEventListener("scroll", function() {
  const nav = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});