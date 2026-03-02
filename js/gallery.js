var images = [
  "images/why.jpg",
  "images/photo2.jpg",
  "images/photo3.jpg",
  "images/photo4.jpg"
];

var i = 0;
var slide = document.getElementById("slide");

function nextImage() {
  i = (i + 1) % images.length;
  slide.src = images[i];
  slide.alt = "Image " + (i + 1);
}

slide.src = images[i];
setInterval(nextImage, 3000);
