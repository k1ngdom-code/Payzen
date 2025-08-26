const getTimeFrame= document.getElementById("boxxx")
const selection= document.getElementById("selection")
const today= document.getElementById("today")
const week= document.getElementById("week")
const month= document.getElementById("month")



selection.addEventListener("click", function(){
    getTimeFrame.style.transform="scale(1)"
})

today.addEventListener("click", function(){
    selection.innerHTML= "Today";
    getTimeFrame.style.transform="scale(0)"
})

week.addEventListener("click", function(){
    selection.innerHTML= "This week";
    getTimeFrame.style.transform="scale(0)"
})

month.addEventListener("click", function(){
    selection.innerHTML= "This Month";
    getTimeFrame.style.transform="scale(0)"
})

const username= document.getElementById("username")

const userImage= document.getElementById("userp")
let userName=localStorage.getItem('username')
if(userName){
username.innerHTML= userName
}else{
    username.innerHTML= localStorage.getItem("emailVal")
}
const imageURL= sessionStorage.getItem("uploadedImg")
userImage.src= imageURL


 const accNumber= document.getElementById("phone")
 const storedPN= localStorage.getItem("phoneVal")
if(storedPN){
 accNumber.innerHTML= storedPN
}else{
    accNumber.innerHTML= "0000000000"
}

const notifications= document.getElementById("notif")
const close= document.getElementById("cross")
const messagebox= document.getElementById("messagebox")

notifications.addEventListener("click", ()=>{
messagebox.style.transform="translate(200px, -60px) scale(1)"
})

close.addEventListener("click", ()=>{
messagebox.style.transform="translate(200px, -60px) scale(0)"
})
 const accdate= document.getElementById("date")
 accdate.innerHTML= localStorage.getItem("regDate")

   
    