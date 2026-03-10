export default class Cl_mayores {
    constructor() {
        this.contPersonas = 0;
        this.contMayores = 0;
    }
    procesarPersona(persona) {
        this.contPersonas++;
        if (persona.getEdad() >= 18) {
            this.contMayores++;
        }
    }
    totalPersonas() {
        return this.contPersonas;
    }
    cantidadMayores() {
        return this.contMayores;
    }
    porcentajeMayores() {
        return (this.contMayores / this.contPersonas) * 100;
    }
}
