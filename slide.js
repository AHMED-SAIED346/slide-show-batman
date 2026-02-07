let myImg = document.getElementById("slideshow");
let Images = ["1.jpg", "2.jpg", "3.png", "4.jpg"];

let i = 0;

myImg.setAttribute("src", Images[i]);
setInterval(
    function () {
        myImg.setAttribute("src", Images[i]);
        i++;
        if (i >= Images.length) {
            i = 0;
        }
    }, 1500);