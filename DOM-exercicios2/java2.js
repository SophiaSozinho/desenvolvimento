const titulo = document.querySelector('#titulo');
const campo  = document.querySelector('#campo');

// Lendo o conteúdo
console.log(titulo.textContent); // "Título original"
console.log(campo.value);        // "Texto inicial" — inputs usam .value

// Alterando o conteúdo
titulo.textContent = 'Novo título!';
// A página agora mostra: Novo título!