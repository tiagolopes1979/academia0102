// Preenche o ano no footer
document.getElementById('year').textContent = new Date().getFullYear();

// Trata o envio do formulário de contato
document.getElementById('formContato').addEventListener('submit', function(event) {
  event.preventDefault();

  // Obtém os valores do formulário
  const nome = document.getElementById('nome').value.trim();
  const whats = document.getElementById('whats').value.trim();
  const objetivo = document.getElementById('objetivo').value;
  const msg = document.getElementById('msg').value.trim();

  // Remove caracteres não numéricos do telefone
  const whatsLimpo = whats.replace(/\D/g, '');

  // Formata a mensagem para envio via WhatsApp
  const mensagem = `Olá! Sou ${nome}\n\nMeu objetivo: ${objetivo}\n\nMinha mensagem:\n${msg}`;

  // Cria a URL do WhatsApp (ajuste o número caso necessário)
  const url = `https://wa.me/55${whatsLimpo}?text=${encodeURIComponent(mensagem)}`;

  // Abre no WhatsApp
  window.open(url, '_blank');

  // Limpa o formulário
  this.reset();
});
