  const inputNota = document.getElementById("nota");
  const btnAdicionar = document.getElementById("btnAdicionar");
  const listaNotas = document.getElementById("listaNotas");
  const spanMedia = document.getElementById("media");
  const spanStatus = document.getElementById("status");
  let notas = [];
  btnAdicionar.addEventListener("click", adicionarNota);
  function adicionarNota() {
  const valor = Number(inputNota.value);
  if (valor < 0 || valor > 10 ) {
    alert("Digite uma nota válida entre 0 e 10");
    return;
}
if (inputNota.value === ""){
    alert("Por favor insira uma nota");
    return;
}
  notas.push(valor);
  const li = document.createElement("li");
  li.textContent = valor.toFixed(2);
  listaNotas.appendChild(li);
  inputNota.value = "";
  calcularMedia();
}
function calcularMedia() {
  let soma = 0;
  for (let i = 0; i < notas.length; i++) {
    soma += notas[i];
}
  const media = soma / notas.length;
  spanMedia.textContent = media.toFixed(2);
  if (media >= 6) {
    spanStatus.textContent = "Aprovado";
    spanStatus.style.color = "green";
  } else if (media >= 5) {
    spanStatus.textContent = "Recuperação";
    spanStatus.style.color = "orange";
  } else {
    spanStatus.textContent = "Reprovado";
    spanStatus.style.color = "red";
} }
  
