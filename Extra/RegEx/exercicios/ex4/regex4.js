const cep = "20241-320";
const cepLimpo = cep.replace(/\D/g, "");

if (cepLimpo.length !== 8) {
    throw new Error('O CEP deve conter 8 digítos e um traço!')
} else {
    console.log(`CEP válido! ${cepLimpo}`);
};
