const janela = document.getElementById("janela");
const aceito = document.getElementById("aceito");
const recusar = document.getElementById("recuso");

aceito.addEventListener("click", function() {
    alert("Você aceitou os termos e condições.");
});

recusar.addEventListener("mouseover", function() {
    moveButton();
});

recusar.addEventListener("click", function(e) {
    e.preventDefault();
    moveButton();
});

function moveButton() {
    janelaRect = janela.getBoundingClientRect();

    const bntWidth = recusar.offsetWidth;
    const bntHeight = recusar.offsetHeight;
    
    const maxX = janelaRect.width - bntWidth - 40;
    const maxY = janelaRect.height - bntHeight - 100;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    recusar.style.position = "absolute";
    recusar.style.left = randomX + "px";
    recusar.style.top = randomY + "px";
}