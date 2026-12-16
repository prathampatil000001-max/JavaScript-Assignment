let btn = document.getElementById("btn");
btn.addEventListener("click", function () {
  localStorage.setItem("color", "red");

  document.body.style.backgroundColor = "red";
});

let color = localStorage.getItem("color");
console.log(color);

document.body.style.backgroundColor = color;