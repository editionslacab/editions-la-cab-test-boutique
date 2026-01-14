var slideIndex = 1;
showDivs(slideIndex);

function plusDivs(n) {
  showDivs(slideIndex += n);
}

function showDivs(n) {
  var i;
  var x = document.getElementsByClassName("mySlides");
  if (n > x.length) {slideIndex = 1}    
  if (n < 1) {slideIndex = x.length} ;
  for (i = 0; i < x.length; i++) {
     x[i].style.display = "none";  
  }
  x[slideIndex-1].style.display = "block";  
}

function handleCarouselClick(event) {
    const carousel = event.currentTarget;
    const rect = carousel.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const width = rect.width;

    if (clickX < width / 2) {
        plusDivs(-1); // gauche
    } else {
        plusDivs(1); // droite
    }
}

function handleCarouselMove(event) {
    const carousel = event.currentTarget;
    const rect = carousel.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const width = rect.width;

    if (mouseX < width / 2) {
        carousel.classList.add("cursor-left");
        carousel.classList.remove("cursor-right");
    } else {
        carousel.classList.add("cursor-right");
        carousel.classList.remove("cursor-left");
    }
}



