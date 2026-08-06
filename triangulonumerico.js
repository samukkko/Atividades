const prompt = require ('prompt-sync')()

function piramidenumerica(){
let numero = Number(prompt('digite um número positivo:'))

for(let i = 1; i <= numero; i++){
    let linha = "";
    for(let z = 1; z <= i; z++) {
    linha = linha + i
}
console.log(linha)
  } 
}
piramidenumerica()