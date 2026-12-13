$(document).ready(function(){
    var bookTiles = $("#wrapper > div");
    var totalBooks = bookTiles.length;

    if (window.location.hash && /^#th\d+$/.test(window.location.hash)) {
        var targetBook = document.querySelector(window.location.hash);
        if (targetBook && targetBook.closest("#wrapper")) {
            window.requestAnimationFrame(function(){
                targetBook.focus({ preventScroll: true });
                targetBook.scrollIntoView({ block: "center" });
            });
        }
    }

    // Reveal each synopsis on hover or keyboard focus without fading the cover.
    bookTiles.on("mouseenter focusin", function(){
        $(this).addClass("hovered");
    }).on("mouseleave focusout", function(){
        $(this).removeClass("hovered");
    }).on("click", function(){
        // Clicking a book category tile navigates to the detailed First Edition showcase
        var targetLink = $(this).attr("data-link") || "showcase.html";
        window.location.href = targetLink;
    }).on("keydown", function(e){
        // Keyboard accessibility: Enter or Space activates selection
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            $(this).trigger("click");
        }
    });

    // Category Filter Controls (Assign03 Part 2 & Part 3 concepts)
    $(".filter-btn").on("click", function(){
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        var filter = $(this).attr("data-filter");

        if (filter === "all") {
            bookTiles.stop(true, true).fadeIn(400);
            $("#shelfStatus").text(totalBooks + " of " + totalBooks + " volumes displayed");
        } else {
            // Hide non-matching items and show matching items
            bookTiles.each(function(){
                if ($(this).hasClass(filter)) {
                    $(this).stop(true, true).fadeIn(400);
                } else {
                    $(this).stop(true, true).fadeOut(300);
                }
            });

            // Update live status announcement
            setTimeout(function(){
                var visibleCount = bookTiles.filter("." + filter).length;
                $("#shelfStatus").text(visibleCount + " of " + totalBooks + " volumes displayed");
            }, 350);
        }
    });

});
