$(document).ready(function(){
    // Rotate text on the side tab (Assign04)
    $("#contact").addClass("rotate");

    // When window scrolls, keep contact elements fixed (Assign04)
    $(window).on("scroll", function(){
        $("#contact").addClass("fixed");
        $("#contactForm").addClass("fixed");
    });

    // Contact / Reading List side bar toggle logic (Assign04 fixed.html)
    var isShowing = 1; // variable to track whether drawer is showing

    $("#contact").on("click", function(e){
        e.preventDefault();

        if (isShowing % 2) {
            // Bring the reading list into view from the right edge.
            $("#contact").stop(true).animate({
                right: "+=400"
            }, 700);

            $("#contactForm").stop(true).animate({
                right: "+=400"
            }, 700);

            $("#contact").addClass("fixed");
            $("#contactForm").addClass("fixed");
            $("#contact").attr("aria-expanded", "true");
            $("#contact").css("background-color", "#d3bcc0");

            isShowing++;
        } else {
            // Hide the reading list beyond the right edge.
            $("#contact").stop(true).animate({
                right: "-=400"
            }, 700);

            $("#contactForm").stop(true).animate({
                right: "-=400"
            }, 700);

            $("#contact").addClass("fixed");
            $("#contactForm").addClass("fixed");
            $("#contact").attr("aria-expanded", "false");
            $("#contact").css("background-color", "#a5668b");

            isShowing++;
        }
    }); // End #contact click

    // Close button inside the flyout panel (Assign04 fixed.html)
    $("#contactClose").on("click", function(e){
        e.preventDefault();

        if (!(isShowing % 2)) {
            $("#contact").stop(true).animate({
                right: "-=400"
            }, 700);

            $("#contactForm").stop(true).animate({
                right: "-=400"
            }, 700);

            $("#contact").addClass("fixed");
            $("#contactForm").addClass("fixed");
            $("#contact").attr("aria-expanded", "false");
            $("#contact").css("background-color", "#a5668b");

            isShowing++;
        }
    }); // End #contactClose click

    // Allow keyboard Enter key on #contact and #contactClose
    $("#contact, #contactClose").on("keydown", function(e){
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            $(this).trigger("click");
        }
    });

    // Keep the index-page opening announcement modal until it is dismissed.
    var promoBanner = $("#promoBanner");
    var promoShade = $("#promoShade");

    if (promoBanner.length && promoShade.length) {
        $("body").addClass("promo-open");
        $("#closeAd").trigger("focus");

    $("#closeAd").on("click", function(e){
        e.preventDefault();
            promoBanner.hide();
            promoShade.hide();
            promoBanner.attr("aria-hidden", "true");
            promoShade.attr("aria-hidden", "true");
            $("body").removeClass("promo-open");
            $("#menuButton").trigger("focus");
    });

        $(document).on("keydown", function(e){
            if (e.key === "Escape" && promoBanner.is(":visible")) {
                $("#closeAd").trigger("click");
            } else if (e.key === "Tab" && promoBanner.is(":visible")) {
                e.preventDefault();
                $("#closeAd").trigger("focus");
            }
        });
    }
});
