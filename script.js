let count = 0;
let text = document.querySelector("#per");
let div = document.querySelector(".text");
let count2 = setInterval(function(params) {
  let inner = document.querySelector(".inner");
  count++;
  inner.style.width = `${count}%`
  text.textContent = `${count}%`
   if(count >= 101) {
   clearInterval(count2);
   div.textContent = "Download Complete";



   
  }
   
},250)