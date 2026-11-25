const texto = "Programar";
const regex = /^[^\W\d]+$/;
const teste = regex.test(texto);

if(teste) {
    console.log('---------------------------');
    console.log('   O texto é válido!');
    console.log(`   Texto: "${texto}"`);
    console.log(`   Retorno: ${teste}`);
    console.log('---------------------------');
} else {
    console.log('---------------------------');
    console.log('   O texto é inválido!');
    console.log(`   Retorno: ${teste}`);
    console.log('   O texto contém números e/ou caracteres especiais.');
    console.log('---------------------------');
};