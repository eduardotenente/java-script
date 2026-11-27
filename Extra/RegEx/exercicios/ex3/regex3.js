const usuario = "shiiiryu123@";
const regex = /^[\w\d]+[^\s\W]$/;
let verificacao = '';

function testarRegex() {
    verificacao = regex.test(usuario);
    console.log();
    console.info('- Teste Concluído!')
    return verificacao;
};

function exibirBusca() {
    if (verificacao) {
        console.log('-----------------------------------');
        console.log('   O nome de usuário é válido!')
        console.log(`   Usuário: ${usuario}`);
        console.log('-----------------------------------');
    } else {
        console.log('-----------------------------------');
        console.log('   O usuário é inválido!');
        console.log('   Por favor, remova espaços ou')
        console.log('   caracteres especiais e tente novamente');
        console.log(`   Usuário: ${usuario}`);
        console.log('-----------------------------------');
    };
};

testarRegex();

exibirBusca();