const carousel = document.querySelector("#images");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

next.addEventListener("click", ()=>{
    carousel.scrollLeft += 300;
})
prev.addEventListener("click", ()=>{
    carousel.scrollLeft -= 300;
})