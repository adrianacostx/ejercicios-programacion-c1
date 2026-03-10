export default class Cl_Personal {
    constructor(nombre, tipo, sueldo) {
        this._nombre = nombre;
        this._tipo = tipo;
        this._sueldo = sueldo;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set tipo(tipo) {
        this._tipo = tipo;
    }
    get tipo() {
        return this._tipo;
    }
    set sueldo(sueldo) {
        this._sueldo = +sueldo;
    }
    get sueldo() {
        return this._sueldo;
    }
    aumento() {
        if (this._tipo === "administrativo") {
            return this._sueldo * 0.10;
        }
        else if (this._tipo === "obrero") {
            return this._sueldo * 0.20;
        }
        return 0;
    }
}
