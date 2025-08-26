const next1= document.getElementById("next1")
const movingPart= document.getElementById("slider")
next1.addEventListener("click", function(){
movingPart.style.transform='translateX(-620px)'
})

const next2= document.getElementById("next2")
const movingPart2= document.getElementById('move')
next2.addEventListener('click', function(){
    movingPart2.style.transform='translateX(-470px)'
})

const next3= document.getElementById("next3")
const movingPart3= document.getElementById('move2')
next3.addEventListener('click', function(){
    movingPart3.style.transform='translateX(-570px)'
})

 function nextpage(){
    window.location.href="signingin.html"
 }