const formularioContato = document.getElementById("formContato");
const statusFormulario = document.getElementById("statusForm");

formularioContato.addEventListener("submit", function (evento) {
  evento.preventDefault();

  if (!formularioContato.reportValidity()) {
    return;
  }

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const assunto = document.getElementById("assunto").value;
  const mensagem = document.getElementById("mensagem").value.trim();

  const corpo = [
    "Nome: " + nome,
    "E-mail para retorno: " + email,
    "",
    "Mensagem:",
    mensagem
  ].join("\\n");

  const destino = "suporteprojetos936@gmail.com";
  const link = "mailto:" + destino
    + "?subject=" + encodeURIComponent(assunto)
    + "&body=" + encodeURIComponent(corpo);

  statusFormulario.textContent = "Abrindo seu aplicativo de e-mail...";
  window.location.href = link;
});
