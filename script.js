class ModeloParaCriarPersonagem {
    constructor(nomePersonagem, codinome, armaPrincipal, velocidade, forca, resistencia) {
        this.nomePersonagem = nomePersonagem;
        this.codinome = codinome;
        this.armaPrincipal = armaPrincipal;
        this.velocidade = velocidade;
        this.forca = forca;
        this.resistencia = resistencia;
    }
 
    descricao_Personagem() {
        return `Personagem: ${this.nomePersonagem} Codinome: ${this.codinome} Arma: ${this.armaPrincipal} Vel: ${this.velocidade} Força: ${this.forca} Res: ${this.resistencia}`;
    }
 
   
    get poderTotal() {
        return this.velocidade + this.forca + this.resistencia;
    }
}
 
const capitao = new ModeloParaCriarPersonagem("Steve Rogers", "Capitão América", "Escudo", 70, 80, 90);
const homemDeFerro = new ModeloParaCriarPersonagem("Tony Stark", "Homem de Ferro", "Armadura", 120, 80, 85);
const hulk = new ModeloParaCriarPersonagem("Bruce Bener", "Hulk", "Soco", 110, 1250, 520);
const thanos = new ModeloParaCriarPersonagem("Thanos", "Thanos", "Manopla do Infinito", 50, 100, 100);
 
const arrayPersonagens = [capitao, homemDeFerro, hulk, thanos];
 
console.log("Arma:");
for (const personagem of arrayPersonagens) {
    console.log(`${personagem.codinome} usa: ${personagem.armaPrincipal}`);
}
 
console.log("Descrição");
for (const personagem of arrayPersonagens) {
    console.log(personagem.descricao_Personagem());
}
 
console.log("Resultado:");
 
let vencedor = arrayPersonagens[0];
 
for (const personagem of arrayPersonagens) {
    if (personagem.poderTotal > vencedor.poderTotal) {
        vencedor = personagem;
    }
}
 
console.log(`vencedor: ${vencedor.codinome}`);