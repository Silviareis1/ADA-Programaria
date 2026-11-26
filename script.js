const formulario = document.getElementById("formularioContato");

formulario.addEventListener("submit", function (evento) {
   evento.preventDefault();

   if (!formulario.checkValidity()) {
      formulario.reportValidity();
      return;
   }

   alert("Prontinho! Você receberá as novidades por e-mail.");
   formulario.reset();
});
