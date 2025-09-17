let idades = [15, 22, 30, 12, 18];

const maiores = idades.filter(idade => idade >= 18);

const textoIdades = maiores.map(idade => `Idade: ${idade}`);

console.log(textoIdades); 

idades.push(25);
console.log(idades);
console.log(maiores);


