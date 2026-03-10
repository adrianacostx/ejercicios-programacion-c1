export default class Cl_persona {
    private nombre: string;
    private edad: number;

    constructor(nombre:string,edad:number){
        this.nombre = nombre;
        this.edad = edad;
    }
    getNombre():string{
        return this.nombre;
    }
    getEdad():number{
        return this.edad;
    }
}