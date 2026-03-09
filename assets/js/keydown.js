a = "pink";
s = "orange";
d = "lightblue";

divKey = document.querySelector("#key");

let changeColor = function (color) {
  divKey.style.backgroundColor = color;
};

document.addEventListener("keydown", function (event) {
  if (event.key === "a" || event.key === "A") {
    changeColor(a);
  } else if (event.key === "s" || event.key === "S") {
    changeColor(s);
  } else if (event.key === "d" || event.key === "D") {
    changeColor(d);
  }
});

q = "purple";
w = "grey";
e = "brown";

let addElement = function () {
    let existing = document.querySelector('#key2');
    if (!existing) {

        let cont = document.getElementById("container");
        let newElement = document.createElement("div");
        newElement.style.width = "200px";
        newElement.style.height = "200px";
        newElement.style.border = "5px solid black";
        newElement.id = "key2";
        cont.appendChild(newElement);
    }
};

let changeColor2 = function (color) {
    let divKey2 = document.querySelector('#key2');
  divKey2.style.backgroundColor = color;
};

document.addEventListener("keydown", function (event) {
  if (event.key === "q" || event.key === "Q") {
    addElement();
    changeColor2(q);
  } else if (event.key === "w" || event.key === "W") {
    addElement();
    changeColor2(w);
  } else if (event.key === "e" || event.key === "E") {
    addElement();
    changeColor2(e);
  }
});
