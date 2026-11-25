const texto = 'JavaScript é sensacional, incrivel e extremamente eficiente';
const regex = /sensacional/;
const colocar = /Python é melhor/;

console.log()
console.log(regex.test(texto));
console.log()
// Testa se contém a palavra "sensacional" na variável texto.

console.log(texto.match(regex));
console.log()
// Retorna um array com as partes correspondentes ao regex.

console.log(texto.replace(regex, '[horrível]'));
console.log()
// Substitui a palavra correspondente ao regex por outro valor (no exemplo, por outra palavra).

console.log(texto.split(regex));
// Quebra o texto onde a palavra é encontrada e retorna um array.

console.log();
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

console.log(regexEmail.test("email@exemplo.com")); // true
console.log(regexEmail.test("email-invalido.com")) // false