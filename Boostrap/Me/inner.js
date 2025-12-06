var text = document.getElementById("text");
window.onresize = function () {
text.innerHTML = "innerWidth :" + window.innerWidth;
}