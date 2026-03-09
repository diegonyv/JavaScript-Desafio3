document.addEventListener("click", function (event) {
  let divId = event.target.id;
  let clickedElement = document.getElementById(divId);
  clickedElement.style.backgroundColor = "black";
  console.log(divId);
});
