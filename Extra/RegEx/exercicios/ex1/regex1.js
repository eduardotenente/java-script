const texto = "12345palavra"
const regex = /^[\d]+$/
const teste = regex.test(texto);


if (regex.test(texto)) {
    console.log('---------------------------')
    console.log('   Contém apenas números.')
    console.log(`   Texto: ${texto}`);
    console.log(`   Retorno: ${teste}`);
    console.log('---------------------------')
} else {
    console.log('-------------------------------------------')
    console.log('   Contém uma ou mais letras no texto!');
    console.log(`   Texto: ${texto}`);
    console.log(`   Retorno: ${teste}`);
    console.log('-------------------------------------------')
}