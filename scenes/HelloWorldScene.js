// URL to explain PHASER scene: https://rexrainbow.github.io/phaser3-rex-notes/docs/site/scene/

export default class HelloWorldScene extends Phaser.Scene {
  constructor() {
    super("hello-world");
  }
}

class Figura {
  #area;
  #perimetro;
  constructor(){
    if (this.constructor === Figura) {
      throw new Error("No se puede instanciar la clase Figura directamente");
    }
  }
  getArea() {
    return 0;
  }
  getPerimetro() {
    return 0;
  }
  mostrarTipo() {
    return "figura";
  }
}

class Circulo extends Figura {
  constructor(radio) {
    super();
    this.radio = radio;
  }
  
  getArea() {
    return Math.PI * this.radio * this.radio;
  }
  
  getPerimetro() {
    return 2 * Math.PI * this.radio;
  }
  
  mostrarTipo() {
    return "círculo";
  }
}

class Rectangulo extends Figura {
  constructor(base, altura) {
    super();
    this.base = base;
    this.altura = altura;
  }
  
  getArea() {
    return this.base * this.altura;
  }
  
  getPerimetro() {
    return 2 * (this.base + this.altura);
  }
  
  mostrarTipo() {
    return "rectángulo";
  }
}

class Triangulo extends Figura {
  constructor(base, altura) {
    super();
    this.base = base;
    this.altura = altura;
  }
  
  getArea() {
    return (this.base * this.altura) / 2;
  }
  
  getPerimetro() {
    // Asumiendo un triángulo equilátero para simplificar
    return 3 * this.base;
  }
  
  mostrarTipo() {
    return "triángulo";
  }
}

/* ----------------- instancias de figuras -----------------

const circulo1 = new Circulo(5);
const rectangulo1 = new Rectangulo(2, 4);
const triangulo1 = new Triangulo(3, 4);

// ----------------- mostrar resultados -----------------
console.log(`${circulo1.mostrarTipo()} --> Area: ${circulo1.getArea()}, Perímetro: ${circulo1.getPerimetro()}`);
console.log(`${rectangulo1.mostrarTipo()} --> Area: ${rectangulo1.getArea()}, Perímetro: ${rectangulo1.getPerimetro()}`);
console.log(`${triangulo1.mostrarTipo()} --> Area: ${triangulo1.getArea()}, Perímetro: ${triangulo1.getPerimetro()}`);
*/

const figuras = [
  new Rectangulo(3, 6),
  new Circulo(5),
  new Triangulo(3, 4),
];
for (let f of figuras) {
  console.log("Figura:", f.mostrarTipo());
  console.log("Área:", f.getArea());
  console.log("Perímetro:", f.getPerimetro());
  console.log("------");
}
