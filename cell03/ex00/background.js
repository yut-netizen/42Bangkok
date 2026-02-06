let scale = 1;

function random_color(){
    var hex , color ;
    hex = '0123456789ABCDEF';
    color = '#';
    for(let i = 0 ; i < 6 ; i++) {
        color += hex[Math.floor(Math.random() * 16)];
    }
    return color;
}

function change_color(){
    document.body.style.backgroundColor = random_color();
    scale += 0.05;
    document.querySelector(".button").style.transform = `scale(${scale})`;
}
