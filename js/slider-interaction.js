window.enableSliderSwipe = function(viewport, onSwipe)
{
    var activePointer = null;
    var suppressClickUntil = 0;

    viewport.addEventListener("dragstart", function(event){
        if (event.target.closest("img")) {
            event.preventDefault();
        }
    });

    viewport.addEventListener("pointerdown", function(event){
        if (event.button !== 0 || !event.target.closest("img")) {
            return;
        }

        activePointer = {
            id: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            currentX: event.clientX,
            currentY: event.clientY
        };
        viewport.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", function(event){
        if (!activePointer || event.pointerId !== activePointer.id) {
            return;
        }

        activePointer.currentX = event.clientX;
        activePointer.currentY = event.clientY;
    });

    window.addEventListener("pointerup", function(event){
        if (!activePointer || event.pointerId !== activePointer.id) {
            return;
        }

        var deltaX = activePointer.currentX - activePointer.startX;
        var deltaY = activePointer.currentY - activePointer.startY;
        var didSwipe = Math.abs(deltaX) >= Math.max(40, viewport.clientWidth * 0.12) &&
            Math.abs(deltaX) > Math.abs(deltaY);

        viewport.classList.remove("is-dragging");
        activePointer = null;

        if (didSwipe) {
            suppressClickUntil = Date.now() + 500;
            onSwipe(deltaX < 0 ? 1 : -1);
        }
    });

    window.addEventListener("pointercancel", function(event){
        if (activePointer && event.pointerId === activePointer.id) {
            activePointer = null;
            viewport.classList.remove("is-dragging");
        }
    });

    viewport.addEventListener("click", function(event){
        if (Date.now() <= suppressClickUntil && event.target.closest("a")) {
            event.preventDefault();
            event.stopPropagation();
            suppressClickUntil = 0;
        }
    }, true);
};
