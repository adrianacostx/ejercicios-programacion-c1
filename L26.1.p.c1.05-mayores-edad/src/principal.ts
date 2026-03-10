import Cl_persona from "./Cl_persona.js";
import Cl_mayores from "./Cl_mayores.js";

const personas = new Cl_mayores();

const persona1 = new Cl_persona('Luis', 15);
personas.procesarPersona(persona1);
const persona2 = new Cl_persona('Ana', 19);
personas.procesarPersona(persona2);
const persona3 = new Cl_persona('José', 21);
personas.procesarPersona(persona3);
const persona4 = new Cl_persona('Carmen', 17);
personas.procesarPersona(persona4);
const persona5 = new Cl_persona('Rosa', 18);
personas.procesarPersona(persona5);
const persona6 = new Cl_persona('José', 22);
personas.procesarPersona(persona6);
const persona7 = new Cl_persona('María', 17);
personas.procesarPersona(persona7);
const persona8 = new Cl_persona('Luz', 19);
personas.procesarPersona(persona8);
const persona9 = new Cl_persona('Rafael', 23);
personas.procesarPersona(persona9);
const persona10 = new Cl_persona('Liz', 15);
personas.procesarPersona(persona10);
const persona11 = new Cl_persona('Marcos', 20);
personas.procesarPersona(persona11);
const persona12 = new Cl_persona('Leo', 16);
personas.procesarPersona(persona12);

console.log(`Cantidad de personas: ${personas.totalPersonas()}`);
console.log(`Cantidad de mayores: ${personas.cantidadMayores()}`);
console.log(`Porcentaje de mayores de edad: ${personas.porcentajeMayores()} %`);

// mostrar salida en el html
const salida = document.getElementById('salida')!;

salida.innerHTML = `
    Cantidad de personas: ${personas.totalPersonas()} <br>
    Cantidad de mayores: ${personas.cantidadMayores()} <br>
    Porcentaje de mayores de edad: ${personas.porcentajeMayores()} %
`