// Menu responsivo para celulares
const menuBotao = document.getElementById('menuBotao');
const menu = document.getElementById('menu');

menuBotao.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  menuBotao.setAttribute('aria-expanded', aberto);
});

// Fecha o menu depois que uma opção é selecionada
document.querySelectorAll('.menu a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('aberto');
    menuBotao.setAttribute('aria-expanded', 'false');
  });
});

/*
  ADICIONE OS LINKS DOS INTEGRANTES AQUI.
  Exemplo:
  const linksIntegrantes = {
    amanda: 'https://seusite.com/amanda',
    ana: 'https://seusite.com/ana',
    davi: 'https://seusite.com/davi',
    guilherme: 'https://seusite.com/guilherme',
    joao: 'https://seusite.com/joao'
  };
*/
const linksIntegrantes = {
  amanda: '',
  ana: '',
  davi: '',
  guilherme: '',
  joao: ''
};

// Quando os endereços forem preenchidos, os cards passam a redirecionar.
document.querySelectorAll('.card[data-link]').forEach((card) => {
  const integrante = card.dataset.link;
  const destino = linksIntegrantes[integrante];

  if (destino) {
    card.href = destino;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
  } else {
    card.addEventListener('click', (evento) => {
      evento.preventDefault();
      const aviso = document.getElementById('avisoLinks');
      aviso.textContent = 'O link desta página ainda será adicionado.';
      aviso.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
});
