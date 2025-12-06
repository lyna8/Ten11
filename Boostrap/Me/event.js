function textStyle () {
    text.style.background = "pink";
    text.style.color = "blue";
    text.style.fontSize = "2em";
    text.style.padding = "15px 0";
    text.style.border = "5px solid red";
}
function eraseTextStyle () {
    text.style.background = "";
    text.style.color = "";
    text.style.fontSize = "";
     text.style.padding = "";
    text.style.border = ""
   
}
function textStyle2 () {
    text.style.padding = "15px 0";
    text.style.border = "5px solid red";

}
text.addEventListener("mouseover", textStyle);
text.addEventListener("mouseout", eraseTextStyle)