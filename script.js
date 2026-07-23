JavaScript


function gerarRoteiro() {
  const checkboxes = document.querySelectorAll('#lista-atividades input[type="checkbox"]:checked');
  const listaResultado = document.getElementById('itens-selecionados');
  const blocoResultado = document.getElementById('resultado');

  // Limpa a lista anterior
  listaResultado.innerHTML = '';

  if (checkboxes.length === 0) {
    alert('Por favor, selecione pelo menos uma atividade!');
    blocoResultado.classList.add('escondido');
    return;
  }

  // Adiciona cada item selecionado à lista
  checkboxes.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item.value;
    listaResultado.appendChild(li);
  });

  // Mostra o bloco de resultado
  blocoResultado.classList.remove('escondido');
}
