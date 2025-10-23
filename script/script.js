// Máscara de CPF
document.getElementById('cpf').addEventListener('input', function (e) {
  let value = e.target.value.replace(/\D/g, '');
  if (value.length > 3 && value.length <= 6)
    value = value.replace(/(\d{3})(\d+)/, '$1.$2');
  else if (value.length > 6 && value.length <= 9)
    value = value.replace(/(\d{3})(\d{3})(\d+)/, '$1.$2.$3');
  else if (value.length > 9)
    value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, '$1.$2.$3-$4');
  e.target.value = value;
});

// Máscara de Telefone
document.getElementById('telefone').addEventListener('input', function (e) {
  let value = e.target.value.replace(/\D/g, '');
  value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
  value = value.replace(/(\d{5})(\d)/, '$1-$2');
  e.target.value = value;
});

// Máscara de CEP
document.getElementById('cep').addEventListener('input', function (e) {
  let value = e.target.value.replace(/\D/g, '');
  value = value.replace(/(\d{5})(\d)/, '$1-$2');
  e.target.value = value;
});

// Alerta de envio estilizado
document.querySelector('form').addEventListener('submit', function (event) {
  event.preventDefault(); // impede envio real
  mostrarAlerta("Formulário enviado com sucesso!");
  this.reset(); // limpa o formulário
});

// Função para mostrar o alerta moderno
function mostrarAlerta(mensagem) {
  const alerta = document.createElement("div");
  alerta.classList.add("alerta-popup");
  alerta.textContent = mensagem;
  document.body.appendChild(alerta);

  setTimeout(() => {
    alerta.classList.add("mostrar");
  }, 10);

  setTimeout(() => {
    alerta.classList.remove("mostrar");
    setTimeout(() => alerta.remove(), 300);
  }, 2500);
}