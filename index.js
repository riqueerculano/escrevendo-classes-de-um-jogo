// Classe genérica para representar um herói
class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo.toLowerCase();
  }

  atacar() {
    let ataque = "";

    switch (this.tipo) {
      case "mago":
        ataque = "magia";
        break;
      case "guerreiro":
        ataque = "espada";
        break;
      case "monge":
        ataque = "artes marciais";
        break;
      case "ninja":
        ataque = "shuriken";
        break;
      default:
        ataque = "um ataque desconhecido";
    }

    console.log(`${this.nome}, o ${this.tipo}, atacou usando ${ataque}`);
  }
}

// Lista de heróis para teste
let listaHerois = [
  new Heroi("Arthurus", 30, "guerreiro"),
  new Heroi("Merlin", 150, "mago"),
  new Heroi("Lee", 40, "monge"),
  new Heroi("Ryu Hayabusa", 35, "ninja")
];

// Laço para atacar com todos os heróis
for (let heroi of listaHerois) {
  heroi.atacar();
}