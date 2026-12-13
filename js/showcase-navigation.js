document.addEventListener("DOMContentLoaded", function(){
    document.querySelectorAll(".author-showcase-select").forEach(function(select){
        select.addEventListener("change", function(){
            if (select.value) {
                window.location.href = "showcase.html?item=" + encodeURIComponent(select.value);
            }
        });
    });
});
