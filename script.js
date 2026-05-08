const carousel = document.getElementById("carousel");

let index = 0;

function slide(){

  index++;

  if(index > 2){
    index = 0;
  }

  carousel.style.transform =
  `translateX(-${index * 100}%)`;

}

setInterval(slide,3000);