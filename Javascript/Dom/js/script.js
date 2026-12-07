// alert("hello, word");
// alert(window.innerWidth);

// Selecionar elemento querySelector
let selector = window.document.querySelector("#container-year");

console.log(selector.innerHTML);
console.log(selector.innerText);
console.log(selector.classList);
console.log(selector.id);
console.log(selector.offsetHeight);

selector.addEventListener('click', function() {
    alert('ativou');
});

// Seletores de elemetos
// ID
window.document.querySelector("#container-year");

// CLASS && TAG
let logo = document.getElementsByClassName('logo');

// Seleciona todas as UL's, retorna uma HTMLCollection
const ul = document.getElementsByTagName('ul');

console.log(logo);
console.log(ul);

// Seletor único

const animais = document.querySelector('.header');
const contato = document.querySelector('#contato');
const ultimoItem = document.querySelector('.nav li:last-child');
// const linkCSS = document.querySelector('[href^="https://"]');
const primeiroUl = document.querySelector('ul');

// Busca dentro do Ul apenas
const navItem = primeiroUl.querySelector('btn');

console.log(document.querySelectorAll('#container-year'));

// Array-Like
// HTMLCollection e NodeList são array-like, parecem uma array mas não são. O método de Array forEach() por exemplo, existe apenas em NodeList.

let nodeList = document.querySelectorAll('#container-year');
nodeList.forEach(item => {
    console.log(item);
})

// ForEach
const div = document.querySelectorAll('div');
console.log(div);

div.forEach((item, index, array) => console.log(item, index, array));

// Classes e atributos

let containerBlock = document.querySelector('.container-block');
console.log(containerBlock);

containerBlock.className; // string
containerBlock.classList; // lista de classes

containerBlock.classList.add('addBlock');
containerBlock.classList.add('menu');
containerBlock.classList.remove('menu');
containerBlock.classList.toggle('ativo'); // adiciona/remove a classe
containerBlock.classList.contains('ativo'); // true ou false
containerBlock.classList.replace('ativo', 'inativo');

containerBlock.attributes; // retorna todos os atributos
containerBlock.attributes[0]; // retorna o primeiro atributo

let img = document.querySelector('.logoDoProjeto');
console.log(img);

console.log(img.getAttribute('src')); // valor do src
console.log(img.setAttribute('alt', 'Texto Alternativo')); // muda o alt
console.log(img.hasAttribute('id')); // true / false
// img.removeAttribute('alt'); // remove o alt

console.log(img.hasAttributes()); // true / false se tem algum atributo

// Dimensões e Distâncias

let logoDoProjeto = window.document.querySelector('.logoDoProjeto');

logoDoProjeto.clientHeight; // height + padding
logoDoProjeto.offsetHeight; // height + padding + border
logoDoProjeto.scrollHeight; // height total, mesmo dentro de scroll

// Distância entre o topo do elemento e o topo da página
logoDoProjeto.offsetTop;

// Distância entre o canto esquerdo do elemento
// e o canto esquerdo da página
console.log(logoDoProjeto.offsetLeft);

const rect = logoDoProjeto.getBoundingClientRect();
rect.height; // height do elemento
rect.width; // width do elemento
rect.top; // distância entre o topo do elemento e o scroll

window.innerWidth; // width do janela
window.outerWidth; // soma dev tools também
window.innerHeight; // height do janela
window.outerHeight; // soma a barra de endereço

window.pageYOffset; // distância total do scroll vertical
window.pageXOffset; // distância total do scroll horizontal

if(window.innerWidth < 600) {
  console.log('Tela menor que 600px');
}

const small = window.matchMedia('(max-width: 600px)');

if(small.matches) {
  console.log('Tela menor que 600px')
} else {
  console.log('Tela maior que 600px')
}

const eventMark = document.querySelectorAll('img');

// // elemento.addEventListener(event, callback, options)
// eventMark.addEventListener('click', function() {
//   alert('Clicou');
// })

// function callback() {
//   alert('Clicou');
// }

// eventMark.addEventListener('click', callback); 

// // Event
// function callback(e) {
//   console.log(e);
// }

// eventMark.addEventListener('click', callback);

// function executarCallback(event) {
//   const currentTarget = event.currentTarget; // this
//   const target = event.target; // onde o clique ocorreu
//   const type = event.type; // tipo de evento
//   const path = event.path;
//   console.log(currentTarget, target, type, path);
// }

// eventMark.addEventListener('click', executarCallback);


// const linkExterno = document.querySelector('a[href^="/"]');

// function clickNoLink(event) {
//   event.preventDefault();
//   console.log(event.currentTarget.href);
// }

// linkExterno.addEventListener('click', clickNoLink);


// function callback(e) {
//   console.log(this); 
//   console.log(this.getAttribute('src'));
// }

// eventMark.addEventListener('click', callback);

function imgSrc(event) {
  const src = event.currentTarget.getAttribute('src');
  console.log(src);
}

eventMark.forEach((img) => {
  img.addEventListener('click', imgSrc);
});

// const hamburger = document.querySelector('.hamburger');

// hamburger.outerHTML; // todo o html do elemento
// hamburger.innerHTML; // html interno
// hamburger.innerText; // texto, sem tags

// hamburger.innerText = '<p>Texto</p>'; // a tag vai como texto
// hamburger.innerHTML = '<p>Texto</p>'; // a tag é renderizada

const lista = document.querySelector('.navigation');

lista.parentElement; // pai
console.log(lista.parentElement.parentElement); // pai do pai
lista.previousElementSibling; // elemento acima
lista.nextElementSibling; // elemento abaixo

lista.children; // HTMLCollection com os filhos
lista.children[0]; // primeiro filho
lista.children[--lista.children.length]; // último filho

lista.querySelectorAll('li'); // todas as LI's
lista.querySelector('li:last-child'); // último filho
