import "@hotwired/turbo-rails"
import "controllers"


/* =========================
   HELPERS
========================= */

const $ = (id) => document.getElementById(id)





/* =========================
   TOAST
========================= */


function showToast(message, icon="✔"){


  const toast = $("toast")
  const text  = $("toast-text")
  const ic    = $("toast-icon")


  if(!toast || !text || !ic) return



  text.textContent = message
  ic.textContent = icon




  // show

  toast.classList.remove(
    "opacity-0",
    "translate-y-4",
    "translate-x-10"
  )


  toast.classList.add(
    "opacity-100",
    "translate-y-0",
    "translate-x-0"
  )



  clearTimeout(window.toastTimer)



  window.toastTimer = setTimeout(()=>{


    // hide


    toast.classList.remove(
      "opacity-100",
      "translate-y-0",
      "translate-x-0"
    )


    toast.classList.add(
      "opacity-0",
      "translate-y-4"
    )


  },1800)



}


window.showToast = showToast










/* =========================
 COPY PASSWORD
========================= */


document.addEventListener(
"click",
async(e)=>{


const btn=e.target.closest(".copy-btn")

if(!btn)return



try{


const res=await fetch(
`/passwords/${btn.dataset.id}/reveal`,
{
headers:{
Accept:"application/json"
}
}
)



if(!res.ok) throw Error()



const data=await res.json()



await navigator.clipboard.writeText(
data.password
)



showToast(
"Password copied",
"✓"
)



}catch{


showToast(
"Copy failed",
"×"
)


}


})











/* =========================
 PASSWORD EYE
========================= */


document.addEventListener(
"click",
async(e)=>{


const btn=e.target.closest(".eye-btn")

if(!btn)return



const card=btn.closest(".password-card")

const field=
card?.querySelector(".password-field")


const mask=
field?.querySelector(".mask")



if(!field)return



if(field.dataset.visible==="true"){


field.dataset.visible="false"

mask.textContent="••••••••••••"

return

}



try{


const res=await fetch(
`/passwords/${field.dataset.id}/reveal`,
{
headers:{
Accept:"application/json"
}
}
)



if(!res.ok)throw Error()



const data=await res.json()



field.dataset.visible="true"

mask.textContent=data.password



}catch{


showToast(
"Failed",
"×"
)


}


})









/* =========================
 SEARCH
========================= */


document.addEventListener(
"input",
(e)=>{


if(e.target.id!=="search")
return



const q=e.target.value.toLowerCase()



document
.querySelectorAll(".password-card")
.forEach(card=>{


card.style.display =
card.innerText
.toLowerCase()
.includes(q)
?""
:""



})


})









/* =========================
 MODAL
========================= */


window.openModal=function(){


$("addPasswordModal")
?.classList.remove("hidden")


$("addPasswordModal")
?.classList.add("flex")


}



window.closeModal=function(){


$("addPasswordModal")
?.classList.add("hidden")


$("addPasswordModal")
?.classList.remove("flex")


}









/* =========================
 OFFCANVAS
========================= */


function openOffcanvas(id){


const canvas=$(id)

const overlay=$("authOverlay")



if(!canvas)return



canvas.classList.remove(
"translate-x-full"
)



overlay?.classList.remove(
"hidden"
)



document.body.classList.add(
"overflow-hidden"
)


}





function closeOffcanvas(id){


$(id)
?.classList.add(
"translate-x-full"
)



$("authOverlay")
?.classList.add(
"hidden"
)



document.body.classList.remove(
"overflow-hidden"
)


}


window.closeAuthCanvas=
()=>closeOffcanvas("authCanvas")



window.openHelpCanvas=
()=>openOffcanvas("helpOffcanvas")


window.closeHelpCanvas=
()=>closeOffcanvas("helpOffcanvas")


window.openSettingsCanvas=
()=>openOffcanvas("settingsOffcanvas")


window.closeSettingsCanvas=
()=>closeOffcanvas("settingsOffcanvas")


window.openPrivacyOffcanvas=
()=>openOffcanvas("privacyOffcanvas")


window.closePrivacyOffcanvas=
()=>closeOffcanvas("privacyOffcanvas")











window.showSignIn = function(){

  document.getElementById("signinPanel")
    ?.classList.remove("hidden")

  document.getElementById("signupPanel")
    ?.classList.add("hidden")


  document.getElementById("tabGlow")
    ?.classList.remove("translate-x-full")


  document.getElementById("signinTab")
    ?.classList.add("text-white")

  document.getElementById("signinTab")
    ?.classList.remove("text-white/50")


  document.getElementById("signupTab")
    ?.classList.remove("text-white")

  document.getElementById("signupTab")
    ?.classList.add("text-white/50")

}





window.showSignUp = function(){


  document.getElementById("signupPanel")
    ?.classList.remove("hidden")

  document.getElementById("signinPanel")
    ?.classList.add("hidden")



  document.getElementById("tabGlow")
    ?.classList.add("translate-x-full")



  document.getElementById("signupTab")
    ?.classList.add("text-white")

  document.getElementById("signupTab")
    ?.classList.remove("text-white/50")



  document.getElementById("signinTab")
    ?.classList.remove("text-white")

  document.getElementById("signinTab")
    ?.classList.add("text-white/50")

}









/* =========================
 DROPDOWNS
========================= */


window.toggleMenu=function(){

$("profileMenu")
?.classList.toggle("hidden")

}



window.toggleAddMenu=function(){

$("addMenu")
?.classList.toggle("hidden")

}








document.addEventListener(
"click",
(e)=>{


const menu=$("profileMenu")

const add=$("addMenu")



if(
menu &&
!e.target.closest("button[onclick='toggleMenu()']")
&&
!menu.contains(e.target)
){

menu.classList.add("hidden")

}



if(
add &&
!e.target.closest("button[onclick='toggleAddMenu()']")
&&
!add.contains(e.target)
){

add.classList.add("hidden")

}



})









/* =========================
 ESC
========================= */


document.addEventListener(
"keydown",
(e)=>{


if(e.key!=="Escape")
return



[
"authCanvas",
"helpOffcanvas",
"settingsOffcanvas",
"privacyOffcanvas"

].forEach(closeOffcanvas)



$("profileMenu")
?.classList.add("hidden")


$("addMenu")
?.classList.add("hidden")


})










/* =========================
 TURBO RESET
========================= */


document.addEventListener(
"turbo:load",
()=>{


[
"authCanvas",
"helpOffcanvas",
"settingsOffcanvas",
"privacyOffcanvas"

].forEach(id=>{


$(id)
?.classList.add(
"translate-x-full"
)


})


$("addPasswordModal")
?.classList.add("hidden")



})

document.addEventListener(
"click",
(e)=>{


const avatar =
e.target.closest(".avatar-choice")


if(!avatar)
return



const remove =
document.getElementById(
"remove_avatar_image"
)


if(remove){

remove.value="1"

}


})

/* =========================
   HOMEPAGE AUTH BUTTONS
========================= */


window.openAuthCanvas = function(){

  const canvas = document.getElementById("authCanvas")

  if(canvas){

    canvas.classList.remove(
      "translate-x-full"
    )

  }


  document.body.classList.add(
    "overflow-hidden"
  )

}





window.closeAuthCanvas = function(){

  const canvas = document.getElementById("authCanvas")

  if(canvas){

    canvas.classList.add(
      "translate-x-full"
    )

  }


  document.body.classList.remove(
    "overflow-hidden"
  )

}






window.showSignIn=function(){


const signin =
document.getElementById("signinPanel")


const signup =
document.getElementById("signupPanel")



signin?.classList.remove("hidden")

signup?.classList.add("hidden")



document
.getElementById("tabGlow")
?.classList.remove(
"translate-x-full"
)



}





window.showSignUp=function(){


const signin =
document.getElementById("signinPanel")


const signup =
document.getElementById("signupPanel")



signup?.classList.remove("hidden")

signin?.classList.add("hidden")



document
.getElementById("tabGlow")
?.classList.add(
"translate-x-full"
)


}
