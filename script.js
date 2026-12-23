const menuButton=document.querySelector(".menu-toggle");
const navigation=document.querySelector(".nav");
if(menuButton&&navigation){
 menuButton.addEventListener("click",()=>{const isOpen=navigation.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(isOpen));menuButton.setAttribute("aria-label",isOpen?"Close navigation":"Open navigation");menuButton.textContent=isOpen?"✕":"☰";});
 navigation.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{navigation.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.setAttribute("aria-label","Open navigation");menuButton.textContent="☰";}));
}
const yearElement=document.getElementById("year");if(yearElement)yearElement.textContent=new Date().getFullYear();
const enquiryForm=document.getElementById("enquiry-form");
if(enquiryForm){
 const status=document.getElementById("form-status");
 const submitButton=enquiryForm.querySelector('button[type="submit"]');
 enquiryForm.addEventListener("submit",async event=>{
  event.preventDefault();
  if(!enquiryForm.reportValidity()) return;
  const originalButtonText=submitButton.innerHTML;
  submitButton.disabled=true;
  submitButton.textContent="SENDING ENQUIRY…";
  status.textContent="Sending your enquiry securely…";
  status.classList.remove("is-warning","is-success");
  try{
   const response=await fetch(enquiryForm.action,{method:"POST",body:new FormData(enquiryForm),headers:{"Accept":"application/json"}});
   if(response.ok){
    status.textContent="Your enquiry has been sent successfully! The ZYRONIX team will review it and contact you by email. This is an enquiry, not a confirmed order.";
    status.classList.add("is-success");
    enquiryForm.reset();
   }else{
    let message="We couldn't send your enquiry. Please try again in a moment.";
    try{const result=await response.json();if(result&&result.errors&&result.errors.length){message=result.errors.map(item=>item.message).join(" ");}}catch(_){}
    status.textContent=message+" If this is your first submission, check whether Formspree requires email verification.";
    status.classList.add("is-warning");
   }
  }catch(error){
   status.textContent="Connection problem — your enquiry wasn't sent. Please check your internet connection and try again.";
   status.classList.add("is-warning");
  }finally{
   submitButton.disabled=false;
   submitButton.innerHTML=originalButtonText;
  }
 });
}
