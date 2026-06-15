import { IComparable } from "./interfaces";

export class NodoDoblementeEnlazado<T extends IComparable<T>>
  implements IComparable<NodoDoblementeEnlazado<T>>
{
  dato: T;
  siguiente: NodoDoblementeEnlazado<T> | null;
  anterior: NodoDoblementeEnlazado<T> | null;

  constructor(dato: T) {
    this.dato = dato;
    this.siguiente = null;
    this.anterior = null;
  }

  toString(): string {
    return `Nodo(${this.dato})`;
  }

  comparar(otro: NodoDoblementeEnlazado<T>): number {
    return this.dato.comparar(otro.dato);
  }
}
