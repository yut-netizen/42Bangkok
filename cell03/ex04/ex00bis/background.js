let scale = 1;

function random_color() {
    let hex = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)];
    }
    return color;
}

$(document).ready(function () {
    $(".button").on("click", function () {
        $("body").css("background-color", random_color());
        scale += 0.05;
        $(this).css("transform", `scale(${scale})`);
    });
});
