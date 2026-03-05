// Abre WhatsApp com mensagem pronta
document.getElementById('btn-whatsapp').addEventListener('click', function() {
  const telefone = "5511987654321";
  const mensagem = "Oi! Vim pelo site da Eletrônica Tabajara. Gostaria de um orçamento / informação sobre:";
  
  const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, '_blank');
});

// Efeito suave de scroll nos links do menu
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  });
});