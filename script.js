document.getElementById("mudarcor").addEventListener("click", function(){
   
  const cores = Math.floor(Math.random() * 16777215).toString(16);

  document.body.style.background = "#" + cores;



})