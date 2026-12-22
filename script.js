const menuButton=document.querySelector(".menu-toggle");
const navigation=document.querySelector(".nav");
if(menuButton&&navigation){
 menuButton.addEventListener("click",()=>{const isOpen=navigation.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(isOpen));menuButton.setAttribute("aria-label",isOpen?"Close navigation":"Open navigation");menuButton.textContent=isOpen?"✕":"☰";});
 navigation.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{navigation.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.setAttribute("aria-label","Open navigation");menuButton.textContent="☰";}));
}
const yearElement=document.getElementById("year");if(yearElement)yearElement.textContent=new Date().getFullYear();
const enquiryForm=document.getElementById("enquiry-form");
if(enquiryForm){enquiryForm.addEventListener("submit",event=>{event.preventDefault();const status=document.getElementById("form-status");status.textContent="Thanks — the enquiry form is designed and ready, but secure submission is not connected yet. Please do not publish this version as accepting live enquiries until the order inbox and backend are configured.";status.classList.add("is-warning");});}
