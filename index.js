const nomeDoHeroi = "Mabel";
let xpDoHeroi = Math.floor(Math.random() * 11000);
let nivelDoHeroi = "";

const niveis = [
{ min: 0, max: 1000, nivel: "Ferro" },
{ min: 1001, max: 2000, nivel: "Bronze" },
{ min: 2001, max: 5000, nivel: "Prata" },
{ min: 5001, max: 7000, nivel: "Ouro" },
{ min: 7001, max: 8000, nivel: "Platina" },
{ min: 8001, max: 9000, nivel: "Ascendente" },
{ min: 9001, max: 10000, nivel: "Imortal" },
{ min: 10001, max: Infinity, nivel: "Radiante" }
];

for (let i = 0; i < niveis.length; i++) {
    let rank = niveis[i];

    if (xpDoHeroi >= rank.min && xpDoHeroi <= rank.max) {
        nivelDoHeroi = rank.nivel;
        break; 
    }
}

console.log(`O Herói de nome ${nomeDoHeroi} está no nível ${nivelDoHeroi} com ${xpDoHeroi} pontos de experiência.`);