const closedone=document.getElementById("closedone")
const backtohome = document.getElementById("backtohome")

if(closedone || backtohome){
    const phonenumberInput= document.getElementById("phonenumberinput")
const amountChosen= document.getElementById("cardamount")

backtohome.addEventListener("click", function(){
    const thatdate= new Date()
    const dataItems={
        phone:phonenumberInput.value,
        date:thatdate,
        amount:amountChosen.value
    }

    let storedData= JSON.parse(localStorage.getItem("datalist")) || []
localStorage.setItem("datalist", JSON.stringify(storedData))
    storedData.push(dataItems)

    window.location.href="homepage.html"
})
}

// handle stat page
const statlist= document.getElementById("statlist")
if(statlist){
    const storedData= JSON.parse(localStorage.getItem("datalist")) || []

    storedData.forEach(item => {
        const li= document.createElement("li")
        li.innerHTML=`
        <span id="boxtitle"><img src="payzen img/phone.png" width="20px"></span>
                <span id="phonenum">${item.phone}</span>
                <span id="transdate">${item.date}</span>
                <p10 id="p10"> &#x20A6 <span id="amountdn">${item.amount}</span></p10>
              
        `
        statlist.appendChild(li)
    });
}