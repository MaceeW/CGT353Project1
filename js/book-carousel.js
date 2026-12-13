document.addEventListener("DOMContentLoaded", function(){
    var carousel = document.querySelector("#bookCarousel");
    if (!carousel) {
        return;
    }

    var track = carousel.querySelector(".book-carousel-track");
    var slides = Array.from(carousel.querySelectorAll(".book-carousel-slide"));
    var indicators = Array.from(carousel.querySelectorAll(".book-carousel-navigation button"));
    var status = carousel.querySelector(".book-carousel-status");
    var currentSlide = 0;

    function showBookSlide(index)
    {
        currentSlide = (index + slides.length) % slides.length;
        track.style.transform = "translateX(-" + (currentSlide * 100) + "%)";

        slides.forEach(function(slide, slideIndex){
            var isCurrent = slideIndex === currentSlide;
            slide.setAttribute("aria-hidden", String(!isCurrent));
            slide.setAttribute("tabindex", isCurrent ? "0" : "-1");
        });

        indicators.forEach(function(indicator, indicatorIndex){
            if (indicatorIndex === currentSlide) {
                indicator.setAttribute("aria-current", "true");
            } else {
                indicator.removeAttribute("aria-current");
            }
        });

        status.textContent = "Book " + (currentSlide + 1) + " of " + slides.length;
    }

    carousel.querySelector(".book-carousel-previous").addEventListener("click", function(){
        showBookSlide(currentSlide - 1);
    });

    carousel.querySelector(".book-carousel-next").addEventListener("click", function(){
        showBookSlide(currentSlide + 1);
    });

    window.enableSliderSwipe(carousel.querySelector(".book-carousel-window"), function(step){
        showBookSlide(currentSlide + step);
    });

    indicators.forEach(function(indicator, index){
        indicator.addEventListener("click", function(){
            showBookSlide(index);
        });
    });

    carousel.addEventListener("keydown", function(event){
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            showBookSlide(currentSlide - 1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            showBookSlide(currentSlide + 1);
        }
    });

    window.addEventListener("keydown", function(event){
        if (event.defaultPrevented ||
            (document.activeElement !== document.body &&
                document.activeElement !== document.documentElement)) {
            return;
        }

        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            showBookSlide(currentSlide + (event.key === "ArrowLeft" ? -1 : 1));
        }
    });

    showBookSlide(0);
});
