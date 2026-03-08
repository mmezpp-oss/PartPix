let otp = ""

function handleSubmit(){

    const email = document.getElementById("input-field").value

    if(!email){
        alert("กรอกอีเมลก่อน")
        return
    }

    let otp = Math.floor(100000 + Math.random()*900000)

    localStorage.setItem("otp",otp)

    emailjs.send(
        "service_ha1ip8m",
        "template_2roya84",
        {
            to_email: email,
            otp: otp
        }
    ).then(function(){

        showModal("ส่ง OTP แล้ว")

    }).catch(function(error){

        console.log(error)

    })

}

function closeModal(){
    document.getElementById("modal-overlay").style.display="none"
}
function showModal(message){

    const overlay = document.getElementById("modal-overlay")
    const text = document.getElementById("modal-message")

    text.innerText = message
    overlay.style.display = "flex"

// ซ่อนอัตโนมัติ 6 วินาที
    setTimeout(()=>{
        overlay.style.display = "none"
        window.location = "otp.html"
    },6000)

}

function closeModal(){
    document.getElementById("modal-overlay").style.display="none"
}
function showPopup(message,redirect){

    const overlay = document.getElementById("popup-overlay")
    const text = document.getElementById("popup-text")

    text.innerText = message
    overlay.style.display="flex"

    setTimeout(()=>{

        overlay.style.display="none"

        if(redirect){
            window.location=redirect
        }

    },6000)

}