import "@hotwired/turbo-rails"
import "controllers"


/* =========================
   HELPERS
========================= */

const $ = (id) => document.getElementById(id)




/* =========================
   EYE TOGGLE
========================= */

document.addEventListener("click", async (e)=>{

  const btn = e.target.closest(".eye-btn")
  if(!btn) return


  const card = btn.closest(".password-card")
  const field = card?.querySelector(".password-field")
  const mask = field?.querySelector(".mask")

  if(!field || !mask) return


  const id = field.dataset.id
  const visible = field.dataset.visible === "true"


  if(visible){

    field.dataset.visible = "false"
    mask.textContent = "••••••••••••••"

    return
  }


  try{

    const res = await fetch(
      `/passwords/${id}/reveal`,
      {
        headers:{
          Accept:"application/json"
        }
      }
    )


    if(!res.ok) throw Error()


    const data = await res.json()


    field.dataset.visible = "true"
    mask.textContent = data.password


  }catch{

    showToast(
      "Failed to reveal",
      "✖"
    )

  }

})





/* =========================
   COPY PASSWORD
========================= */


document.addEventListener("click", async(e)=>{


 const btn = e.target.closest(".copy-btn")

 if(!btn) return


 const id = btn.dataset.id


 try{


  const res = await fetch(
    `/passwords/${id}/reveal`,
    {
      headers:{
        Accept:"application/json"
      }
    }
  )


  if(!res.ok) throw Error()


  const data = await res.json()


  await navigator.clipboard.writeText(
    data.password
  )


  showToast(
    "Copied!",
    "✔"
  )


 }catch{


  showToast(
    "Failed",
    "✖"
  )

 }


})






/* =========================
   TOAST
========================= */


function showToast(message,icon){


 const toast = $("toast")
 const text = $("toast-text")
 const ic = $("toast-icon")


 if(!toast || !text || !ic) return


 text.textContent = message
 ic.textContent = icon


 toast.classList.remove(
  "opacity-0",
  "translate-y-4"
 )


 toast.classList.add(
  "opacity-100",
  "translate-y-0"
 )


 setTimeout(()=>{


  toast.classList.add(
   "opacity-0",
   "translate-y-4"
  )


 },1200)

}







/* =========================
   SEARCH
========================= */


document.addEventListener(
"input",
(e)=>{


 if(e.target.id !== "search")
 return



 const q =
 e.target.value.toLowerCase()



 document
 .querySelectorAll(".password-card")
 .forEach(card=>{


  card.style.display =
  card.innerText
  .toLowerCase()
  .includes(q)
  ? ""
  : "none"


 })


})







/* =========================
   MODAL
========================= */


window.openModal=function(){


 const modal=$("addPasswordModal")


 if(!modal) return


 modal.classList.remove("hidden")
 modal.classList.add("flex")


}




window.closeModal=function(){


 const modal=$("addPasswordModal")


 if(!modal) return


 modal.classList.add("hidden")
 modal.classList.remove("flex")


}








/* =========================
   OFFCANVAS SYSTEM
========================= */


function openOffcanvas(id){


 const canvas=$(id)
 const overlay=$("authOverlay")


 if(!canvas) return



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


 const canvas=$(id)
 const overlay=$("authOverlay")


 canvas?.classList.add(
  "translate-x-full"
 )


 overlay?.classList.add(
  "hidden"
 )


 document.body.classList.remove(
  "overflow-hidden"
 )


}



window.openOffcanvas = openOffcanvas
window.closeOffcanvas = closeOffcanvas




window.openAuthCanvas =
()=>openOffcanvas("authCanvas")


window.closeAuthCanvas =
()=>closeOffcanvas("authCanvas")



window.openHelpCanvas =
()=>openOffcanvas("helpOffcanvas")


window.closeHelpCanvas =
()=>closeOffcanvas("helpOffcanvas")



window.openSettingsCanvas =
()=>openOffcanvas("settingsOffcanvas")


window.closeSettingsCanvas =
()=>closeOffcanvas("settingsOffcanvas")



window.openPrivacyOffcanvas =
()=>openOffcanvas("privacyOffcanvas")


window.closePrivacyOffcanvas =
()=>closeOffcanvas("privacyOffcanvas")









/* =========================
   OVERLAY CLOSE
========================= */


document.addEventListener(
"click",
(e)=>{


 if(e.target.id !== "authOverlay")
 return



 [
  "authCanvas",
  "helpOffcanvas",
  "settingsOffcanvas",
  "privacyOffcanvas"
 ]
 .forEach(closeOffcanvas)



})









/* =========================
   ESC CLOSE EVERYTHING
========================= */


document.addEventListener(
"keydown",
(e)=>{


 if(e.key !== "Escape")
 return



 [
  "authCanvas",
  "helpOffcanvas",
  "settingsOffcanvas",
  "privacyOffcanvas"
 ]
 .forEach(closeOffcanvas)



 $("profileMenu")
 ?.classList.add("hidden")



 $("addMenu")
 ?.classList.add("hidden")



})









/* =========================
   AUTH TABS
========================= */


window.showSignIn=function(){


 $("signinPanel")
 ?.classList.remove("hidden")


 $("signupPanel")
 ?.classList.add("hidden")



 $("signinTab")
 ?.classList.add(
  "bg-white/20",
  "text-white"
 )


 $("signupTab")
 ?.classList.remove(
  "bg-white/20"
 )


}





window.showSignUp=function(){


 $("signupPanel")
 ?.classList.remove("hidden")


 $("signinPanel")
 ?.classList.add("hidden")



 $("signupTab")
 ?.classList.add(
  "bg-white/20",
  "text-white"
 )


 $("signinTab")
 ?.classList.remove(
  "bg-white/20"
 )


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


 const profile=$("profileMenu")
 const add=$("addMenu")



 if(
 profile &&
 !e.target.closest("[onclick='toggleMenu()']")
 &&
 !profile.contains(e.target)
 ){

  profile.classList.add("hidden")

 }



 if(
 add &&
 !e.target.closest("[onclick='toggleAddMenu()']")
 &&
 !add.contains(e.target)
 ){

  add.classList.add("hidden")

 }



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
 ]
 .forEach(id=>{


  $(id)
  ?.classList.add(
   "translate-x-full"
  )


 })



 $("addPasswordModal")
 ?.classList.add("hidden")



})
