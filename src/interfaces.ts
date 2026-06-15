export interface IContenedor<T> {
  agregar(elemento: T): void;
  eliminar(): T | undefined;
  obtener(): T | undefined;
  estaVacia(): boolean;
  tamanio(): number;
}

export interface IComparable<T> {
  comparar(otro: T): number;
}

export interface IIterable<T> {
  [Symbol.iterator](): Iterator<T>;
}

export type Par<A, B> = {
  primero: A;
  segundo: B;
};
