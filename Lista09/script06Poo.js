//Maioridade: Receba uma idade e retorne "Maior de idade" ou "Menor de idade" usando um operador ternário dentro da arrow function.
const verificarMaioridade = idade => idade >= 18 ? "Maior de idade" : "Menor de idade"
console.log(`Idade 16: ${verificarMaioridade(16)}`)