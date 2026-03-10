import Cl_persona from "./Cl_persona.js";
export default class Cl_mayores {
    private contPersonas: number;
    private contMayores: number;
    constructor(){
        this.contPersonas = 0;
        this.contMayores = 0;
    }
    procesarPersona(persona: Cl_persona):void{
        this.contPersonas++;
        if(persona.getEdad() >= 18){
            this.contMayores++;
        }
    }
    totalPersonas():number{
        return this.contPersonas;
    }
    cantidadMayores():number{
        return this.contMayores;
    }
    porcentajeMayores(): number {
        return (this.contMayores / this.contPersonas) * 100;
    }
}