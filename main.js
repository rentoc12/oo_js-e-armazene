// Classe abstrata (genérica)
class Veiculo {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
  }

  ligar() {
    console.log(`O veículo ${this.marca} ${this.modelo} está ligando...`);
  }

  desligar() {
    console.log(`O veículo ${this.marca} ${this.modelo} foi desligado.`);
  }
}

// Classe herdeira: Carro
class Carro extends Veiculo {
  constructor(marca, modelo, portas) {
    super(marca, modelo);
    this.portas = portas;
  }

  detalhes() {
    console.log(`Carro: ${this.marca} ${this.modelo}, ${this.portas} portas.`);
  }
}

// Classe herdeira: Moto
class Moto extends Veiculo {
  constructor(marca, modelo, cilindradas) {
    super(marca, modelo);
    this.cilindradas = cilindradas;
  }

  detalhes() {
    console.log(`Moto: ${this.marca} ${this.modelo}, ${this.cilindradas}cc.`);
  }
}

// 🔹 Criando instâncias de objetos
const carro1 = new Carro("Toyota", "Corolla", 4);
const carro2 = new Carro("Honda", "Civic", 4);
const moto1 = new Moto("Yamaha", "MT-07", 689);

// Usando métodos
carro1.detalhes();
carro1.ligar();

carro2.detalhes();
carro2.desligar();

moto1.detalhes();
moto1.ligar();
