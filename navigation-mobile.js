/* Shared touch behavior for the nested truck-crane navigation. */
(function(){
 document.querySelectorAll(".site-header .nav-subproducts").forEach(function(button){
  if(button.dataset.mobileSubmenuBound==="true")return;
  button.dataset.mobileSubmenuBound="true";
  button.addEventListener("click",function(){
   var submenu=button.closest(".nav-subdropdown");
   if(!submenu)return;
   var opened=submenu.classList.toggle("submenu-open");
   button.setAttribute("aria-expanded",String(opened));
  });
 });
})();