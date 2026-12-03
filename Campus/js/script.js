function abrirGaleria() {
    const modal = document.getElementById("modalGaleria");
    const foto = document.getElementById("fotoModal");

    fotoAtual = 0;
    foto.src = fotos[fotoAtual];

    modal.style.display = "flex";
}
function fecharGaleria() {
    document.getElementById("modalGaleria").style.display = "none";
}
let fotos = [
    "../assets/Img/img.ipnk/1794003263381.jpg",
    "../assets/Img/img.ipnk/1791492867947.jpg",
    "../assets/Img/im.ipnk/1794003314525.jpg"
];

let fotoAtual = 0;

function fotoProxima() {
    fotoAtual++;

    if (fotoAtual >= fotos.length) {
        fotoAtual = 0;
    }

    document.getElementById("fotoModal").src = fotos[fotoAtual];
}

function fotoAnterior() {
    fotoAtual--;

    if (fotoAtual < 0) {
        fotoAtual = fotos.length - 1;
    }

    document.getElementById("fotoModal").src = fotos[fotoAtual];
}

function abrirMenu() {
    const menu = document.querySelector(".menu");

    menu.style.display = "flex";
    menu.style.position = "absolute";
    menu.style.top = "100%";
    menu.style.left = "0";
    menu.style.width = "100%";
    menu.style.background = "white";
    menu.style.flexDirection = "column";
    menu.style.padding = "15px 5%";
    menu.style.zIndex = "9999";
}