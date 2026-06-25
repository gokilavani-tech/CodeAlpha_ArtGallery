const buttons = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".gallery-item");
const body = document.body;
buttons.forEach(btn => {
btn.addEventListener("click", () => {
document
.querySelector(".active")
.classList.remove("active");
btn.classList.add("active");
const filter = btn.dataset.filter;
body.classList.remove(
"all-theme",
"flowers-theme",
"animals-theme",
"insects-theme",
"birds-theme"
);
switch(filter){
case "flowers":
body.classList.add("flowers-theme");
break;
case "animals":
body.classList.add("animals-theme");
break;
case "insects":
body.classList.add("insects-theme");
break;
case "birds":
body.classList.add("birds-theme");
break;
default:
body.classList.add("all-theme");
}
items.forEach(item=>{
if(
filter === "all" ||
item.classList.contains(filter)
){
item.style.display = "block";
}
else{
item.style.display = "none";
}
});
});
});
const search =
document.getElementById("search");
search.addEventListener("keyup",()=>{
const value =
search.value.toLowerCase();
items.forEach(item=>{
if(
value === "" ||
item.className
.toLowerCase()
.includes(value)
){
item.style.display = "block";
}
else{
item.style.display = "none";
}
});

});
const images =
document.querySelectorAll(".gallery-item img");
const lightbox =
document.querySelector(".lightbox");
const lightboxImg =
document.querySelector(".lightbox-img");
const closeBtn =
document.querySelector(".close");
const nextBtn =
document.querySelector(".next");
const prevBtn =
document.querySelector(".prev");
const counter =
document.querySelector(".counter");
let current = 0;
function showImage(index){
lightboxImg.src =
images[index].src;
counter.innerHTML =
`${index + 1} / ${images.length}`;
}
images.forEach((img,index)=>{
img.addEventListener("click",()=>{
current = index;
lightbox.style.display = "flex";
showImage(current);
});
});
nextBtn.addEventListener("click",()=>{
current++;
if(current >= images.length){
current = 0;
}
showImage(current);
});
prevBtn.addEventListener("click",()=>{
current--;
if(current < 0){
current = images.length - 1;
}
showImage(current);
});
closeBtn.addEventListener("click",()=>{
lightbox.style.display = "none";
});
lightbox.addEventListener("click",(e)=>{
if(e.target === lightbox){
lightbox.style.display = "none";
}
});
document.addEventListener("keydown",(e)=>{
if(lightbox.style.display === "flex"){
if(e.key === "ArrowRight"){
nextBtn.click();
}
if(e.key === "ArrowLeft"){
prevBtn.click();
}
if(e.key === "Escape"){
lightbox.style.display = "none";
}
}
});
const themeBtn =
document.getElementById("themeToggle");
themeBtn.addEventListener("click",()=>{
body.classList.toggle("dark");
});