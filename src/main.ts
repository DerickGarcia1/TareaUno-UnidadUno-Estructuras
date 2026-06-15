import { Par } from "./interfaces";
import { NodoDoblementeEnlazado } from "./NodoDoblementeEnlazado";
import { IComparable } from "./interfaces";

class Numero implements IComparable<Numero> {
  constructor(public valor: number) {}
  comparar(otro: Numero): number {
    return this.valor - otro.valor;
  }
  toString(): string {
    return `${this.valor}`;
  }
}

const nodo1 = new NodoDoblementeEnlazado(new Numero(10));
const nodo2 = new NodoDoblementeEnlazado(new Numero(20));

nodo1.siguiente = nodo2;
nodo2.anterior = nodo1;

console.log(nodo1.toString());
console.log(nodo2.toString());
console.log("Comparacion:", nodo1.comparar(nodo2));

const par: Par<string, number> = { primero: "edad", segundo: 21 };
console.log("Par:", par);
