function trocarFoto(imagem) {
    document.getElementById("fotoPrincipal").src = imagem;
}

function abrirGaleria() {
    alert("Galeria de fotos do Campus IPNK");
}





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
    "../assets/Img/img.ipnk/1791492867947.jpg"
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