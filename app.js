// 01) Leia 20 valores reais e calcule seu somatório utilizando a instrução while

var i = 0
while (i < 10) {
    console.log(i)
    i++
}

// 02) Leia 20 valores reais e calcule seu somatório utilizando a instrução do...while

var i = 0
do {
    console.log(i)
    i++
} while (i < 10)

// 03) Implemente também em JavaScript, mas desta vez utilizando as estruturas de repetição, onde o programa
// deverá finalizar quando o usuário digitar 0, caso contrário ficará cadastrando os pedidos, agora vai poder
// acumular mais de um produto e ao final deverá ser dada a soma dos pedidos em uma lanchonete.
// Escreva um algoritmo que leia o código do item adquirido pelo consumidor e a quantidade, calculando e
// mostrando o valor a pagar. Não será necessário exibir o produto e o valor, somente o valor final.

let valorTotal = 0
let codigo = parseInt(prompt("Digite o código do produto (ou 0 para finalizar):"))

while (true) {
if (codigo === 0) {
break;
}

let quantidade = parseInt(prompt("Digite a quantidade:"));

switch (codigo) {
case 100: // Cachorro Quente
  valorTotal += 1.70 * quantidade
  break
case 101: // Bauru Simples
  valorTotal += 2.30 * quantidade
  break
case 102: // Bauru com ovo
  valorTotal += 2.60 * quantidade
  break
case 103: // Hamburguer
  valorTotal += 2.40 * quantidade
  break
case 104: // Cheeseburguer
  valorTotal += 2.50 * quantidade
  break
case 105: // Refrigerante
  valorTotal += 1.00 * quantidade
  break
  default:
  alert("Código inválido! Por favor, tente novamente.")
  break
}
}

// 04) Faça um algoritmo em JavaScript que leia um conjunto de 15 valores, um de cada vez, utilizando
// estrutura de repetição, acompanhados de um código 1 ou 2. O valor representa o número de cobaias
// utilizadas em uma das 15 experiências feitas e os códigos 1 e 2 representam respectivamente coelhos e
// ratos. Mostre no final:
// a. o total de cobaias utilizadas;
// b. o total de coelhos;
// c. total de ratos; e
// d. o percentual de coelhos e ratos.

let totalCoelhos = 0;
let totalRatos = 0;
let totalCobaias = 0;

for (let i = 1; i <= 15; i++) {

  const quantidade = parseInt(prompt(`Experiência ${i}/15:\nDigite o número de cobaias:`))


  const codigo = parseInt(prompt(`Experiência ${i}/15:\nQual o código do animal? (1 = Coelho, 2 = Rato)`))

  if (codigo === 1) {
    totalCoelhos += quantidade
  } else if (codigo === 2) {
    totalRatos += quantidade
  } else {
    alert("Código inválido. Os dados desta experiência não serão contados.")
  }
}

totalCobaias = totalCoelhos + totalRatos

let percentualCoelhos = 0
let percentualRatos = 0

if (totalCobaias > 0) {
  percentualCoelhos = (totalCoelhos / totalCobaias) * 100
  percentualRatos = (totalRatos / totalCobaias) * 100
}

const resultadoFinal = `
--- RELATÓRIO FINAL DAS EXPERIÊNCIAS ---

a. Total de cobaias utilizadas: ${totalCobaias}
b. Total de coelhos: ${totalCoelhos}
c. Total de ratos: ${totalRatos}
d. Percentual de coelhos: ${percentualCoelhos.toFixed(2)}%
d. Percentual de ratos: ${percentualRatos.toFixed(2)}%
`

alert(resultadoFinal)

// 05) Faça um algoritmo que apresente o quadrado de cada um dos números pares entre 1 a 100.

console.log("--- Quadrado dos Números Pares de 1 a 100 ---")
for (let numero = 2; numero <= 100; numero += 2) {
const quadrado = numero * numero
console.log(`O quadrado de ${numero} é ${quadrado}`)
}
