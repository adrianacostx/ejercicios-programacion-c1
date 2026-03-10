export default class Cl_Personal {
  private _nombre: string;
  private _tipo: string;
   private _sueldo: number;


  constructor(nombre: string, tipo: string, sueldo: number) {
    this._nombre = nombre;
    this._tipo = tipo;
    this._sueldo = sueldo;
  }

  set nombre(nombre: string) {
    this._nombre = nombre;
  }

  get nombre(): string {
    return this._nombre;
  }

  set tipo(tipo: string) {
    this._tipo = tipo;
   
  }

  get tipo(): string {
    return this._tipo;
  }

  
  set sueldo(sueldo: number) {
    this._sueldo = +sueldo;
  }

  get sueldo(): number {
    return this._sueldo;
  }


    aumento(): number {
       
        if (this._tipo === "administrativo") {
            return this._sueldo * 0.10;  
        } else if (this._tipo === "obrero") {
            return this._sueldo * 0.20;  
        }
        return 0;  
    }
}