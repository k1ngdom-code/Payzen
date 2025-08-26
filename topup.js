// for the pin section
const pinmodal = document.getElementById("box")
const openPinModal = document.getElementById("confirm")
const closePinModal = document.getElementById("closefirst")
const continueToDone = document.getElementById("continue")

// for the done modal
const doneModal = document.getElementById("donemodal")
const closeDoneModal = document.getElementById("closedone")

openPinModal.addEventListener("click", () => {
    pinmodal.style.transform = "scale(1)"
     const amt=document.getElementById("amountchosen")
amt.innerHTML= amountchosen.value
})
closePinModal.addEventListener("click", function () {
    pinmodal.style.transform = "scale(0)"
    
})
closeDoneModal.addEventListener('click', function () {
    doneModal.style.transform = "scale(0)"


    let date= new Date()
//store data
localStorage.setItem("date", date)
localStorage.setItem("topupPhone", phonenumberinput.value)
localStorage.setItem("topupAmount", amountchosen.value)

window.location.href="homepage.html"
})



//get amount and phone number
const phonenumberinput= document.getElementById("phonenumberinput")
const amountchosen= document.getElementById("cardamount")

//get specific amounts selection
const fifty= document.getElementById("fifty")
const hundred= document.getElementById("hundred")
const twohunds= document.getElementById("twohunds")
const fivehunds= document.getElementById("fivehunds")
const onegrand= document.getElementById("onegrand")
const twogrand= document.getElementById("twogrand")

// selcting

fifty.addEventListener("click", function(){
    amountchosen.value="50"
    
})
hundred.addEventListener("click", function(){
    amountchosen.value="100"
})
twohunds.addEventListener("click", function(){
    amountchosen.value="200"
})
fivehunds.addEventListener("click", function(){
    amountchosen.value="500"
})
onegrand.addEventListener("click", function(){
    amountchosen.value="1000"
})
twogrand.addEventListener("click", function(){
    amountchosen.value="2000"
})

document.getElementById("x").addEventListener("click", ()=>{
    amountchosen.value=""
})



// PIN verification
const inputSum=
+document.getElementById("one").value+
+document.getElementById("two").value+
+document.getElementById("three").value+
+document.getElementById("four").value
localStorage.setItem("inputsum", inputSum)
const errormsg = document.getElementById("red")
const inputs = document.querySelector("input")



continueToDone.addEventListener("click", function () {
let localStorageSum = localStorage.getItem("localSum")
  
    if (!localStorage.getItem("inputsum") ===  localStorageSum) {
        pinmodal.style.transform = "scale(1)"
        doneModal.style.transform = "scale(0)"

    } else {
        pinmodal.style.transform = "scale(0)"
        doneModal.style.transform = "scale(1)"
        errormsg.style.display = "flex"
    }

   console.log(localStorage.getItem("inputsum"))  
})

const back= document.getElementById("back")
back.addEventListener("click", append)

 function append(){
let date= new Date()
//store data
localStorage.setItem("date", date)
localStorage.setItem("topupPhone", phonenumberinput.value)
localStorage.setItem("topupAmount", amountchosen.value)

window.location.href="homepage.html"
 }

 /*
 transStatus.innerHTML=`
 <div class="tbox">
            <span id="title">Top up</span>
            <span id="thatdate" style="font-size: 13px; display: flex;
        position: absolute;transform: translate(-5px, -5px);
        ">${date}</span>
            <p7 id="p7"> &#x20A6<span id="amountdone">${localStorage.getItem("topupAmount")}</span></p7>
        </div>
`

statisticItem.innerHTML=`
 <li class="tbox">
            <span id="title"><img src="payzen img/phone.png" width="20px" alt="">Top up </span>
            <span id="phoneno">${localStorage.getItem("topupPhone")}</span>
            <span id="thatdate">${localStorage.getItem("date")}</span>
            <p7 id="p7"> &#x20A6<span id="amountdone">${localStorage.getItem("topupAmount")}</span></p7>
        
    </li>
`
 */
 