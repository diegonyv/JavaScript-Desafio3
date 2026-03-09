// Copy del Ejercicio

      // function pintar() {
      //   ele.style.backgroundColor = "yellow";
      // }
      // const ele = document.getElementById("ele1");
      // ele.addEventListener("click", pintar);

// 2.2

// ele = document.querySelector('#ele1')

// let pintar = function() {
//   ele.style.backgroundColor = 'yellow'
// }

// ele.addEventListener('click', pintar);

//2.3

ele = document.querySelector('#ele1')

let pintar = function(color = 'green') {
  ele.style.backgroundColor = color
}

ele.addEventListener('click', function() {
  pintar('yellow')
});
