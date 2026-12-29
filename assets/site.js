(function(){
  function $all(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
  /* burger */
  document.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest(".burger");
    if(b){var n=b.closest(".top").querySelector(".nav");var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o?"true":"false")}
  });
  /* countdown to LEROUX NIGHT: calendar days to 15 Apr 2027, Paris date */
  var target=Date.UTC(2027,3,15);
  function tick(){
    var now=Date.parse(new Date().toLocaleDateString("en-CA",{timeZone:"Europe/Paris"}));
    var d=Math.max(0,Math.round((target-now)/86400000));
    $all(".cd-n").forEach(function(el){el.textContent=d});
  }
  tick();
})();
