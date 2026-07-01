console.log(`slide is running`)

const images=["img1.png","img2.png",'img3.png',`img4.png`]

let currentIndex=0

let slide=document.querySelector("#slide")

function showSlide(index){
    slide.src=images[index]
}
function nextSlide(){
    currentIndex=(currentIndex+1)%images.length
    showSlide(currentIndex)
}
function previousSlide(){
    currentIndex=(currentIndex-1+images.length)%images.length
    showSlide(currentIndex)
}
 setInterval(nextSlide,3000)