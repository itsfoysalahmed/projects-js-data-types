function subscribe() {
  document.getElementById("sub").style.backgroundColor = "gray";
}

function dbl() {
  document.getElementById("dbl").style.backgroundColor = "gray";
}

function context() {
  document.getElementById("context").style.backgroundColor = "gray";
}

function mous() {
  document.getElementById("mous").style.backgroundColor = "gray";
}

function like() {
  document.getElementById("like").innerHTML =
    '<i class="fa-solid fa-thumbs-up"></i> Liked';
}

let count = 0;

function inc() {
  count++;
  document.getElementById("add").innerHTML = count;
}

function like_to() {
  document.getElementById("like_to").innerHTML =
    '<i class="fa-solid fa-thumbs-up"></i> LIKE';
}
function dislike_to() {
  document.getElementById("dislike_to").innerHTML =
    '<i class="fa-solid fa-thumbs-down"></i> DISLIKE';
}

function inc() {
  count++;
  document.getElementById("add").innerHTML = count;
}

function dec() {
  count--;
  document.getElementById("add").innerHTML = count;
}

function reset() {
  location.reload();
  count = 0;
  document.getElementById("add").innerHTML = count;
}

let date = new Date();
document.getElementById("date").innerHTML =
  `Date: ${date.toLocaleDateString()}`;

document.getElementById("time").innerHTML =
  `Time: ${date.toLocaleTimeString()}`;
