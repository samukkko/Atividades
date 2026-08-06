const prompt = require ('prompt-sync')()

function moldura(){
let altura = Number(prompt('digite a altura:'));
let largura = Number(prompt('digite a largura:'));

for(let i = 1; i <= altura; i++){
    let linha = " ";
    for(let z = 1; z <= largura; z++) {
    linha = linha + " * "
    if( i === 1 || i === altura){
        linha = "*"
    }else {
            for(let m = 1; m <= i;m++){
if( m === 1 || m === largura)
            }
        }
    }
for(let m = 1; m <= i;m++){
    if( m === 1 || m === largura){
     } else{
            linha = ("*")
        }
linha = "*"
    }
}
    
}
console.log(linha)
  
moldura()
