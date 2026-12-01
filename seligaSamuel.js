let nomeHamburgueria = "Hamana's";
let tempoEntrega = 35;            
let precoCombo = 42.90;            
let entregaGratis = true;          
const descontoFixo = 5.99;
let valorFinal = precoCombo - descontoFixo;
let cardapio = ["X-Bacon", "Batata Frita", "Smash BBQ", "Dog Coração"];
console.log(`=== ${nomeHamburgueria} ===\nCombo: ${cardapio[0]} + ${cardapio[1]}\nEntrega: ${tempoEntrega} min | Grátis: ${entregaGratis}\nCardápio completo: ${cardapio.join(", ")}`);
console.log(`Preço original: R$ ${precoCombo.toFixed(2)}\nDesconto: R$ ${descontoFixo}\nValor final: R$ ${valorFinal}`);
