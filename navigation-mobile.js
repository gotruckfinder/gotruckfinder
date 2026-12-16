/* Shared mobile navigation behavior and truck-crane submenu parity. */
(function(){
  document.querySelectorAll(".site-header").forEach(function(header){
    var toggle=header.querySelector(".nav-toggle");
    if(toggle&&!toggle.dataset.sharedNavBound){
      toggle.dataset.sharedNavBound="1";
      toggle.addEventListener("click",function(){
        var open=header.classList.toggle("nav-open");
        toggle.setAttribute("aria-expanded",String(open));
      });
    }
    header.querySelectorAll(".nav-subproducts").forEach(function(button){
      if(button.dataset.sharedSubBound)return;
      button.dataset.sharedSubBound="1";
      button.addEventListener("click",function(){
        var item=button.closest(".nav-subdropdown");
        var open=item.classList.toggle("submenu-open");
        button.setAttribute("aria-expanded",String(open));
      });
    });
    header.querySelectorAll(".nav-dropdown > button").forEach(function(button){
      if(button.dataset.sharedDropBound)return;
      button.dataset.sharedDropBound="1";
      button.addEventListener("click",function(){
        var item=button.closest(".nav-dropdown");
        var open=item.classList.toggle("products-open");
        button.setAttribute("aria-expanded",String(open));
      });
    });
  });
})();