import Cl_Personal from "./Cl_Personal.js";
import Cl_Empresa from "./Cl_Empresa.js";

 
const Juan = new Cl_Personal("Juan", "obrero", 100);
const Ana = new Cl_Personal("Ana", "obrero", 120);
const Lin = new Cl_Personal("Lin", "administrativo", 200);
const Mary = new Cl_Personal("Mary", "obrero", 50);
const Carlos = new Cl_Personal("Carlos", "administrativo", 150);

const empresa = new Cl_Empresa();  


const listaPersonal = [Juan, Ana, Lin, Mary, Carlos];


listaPersonal.forEach(personal => empresa.procesarPersonal(personal));


let resultadosHTML = "";

listaPersonal.forEach(personal => {
    resultadosHTML += `<p>${personal.nombre} tiene un aumento de $${personal.aumento()}</p>`;
});


resultadosHTML += `<p>El total de monto adicional que debe pagar la empresa es de: $${empresa.totalAdicional()}</p>`;


let body = document.getElementById("body");
if (body) {
    body.innerHTML = resultadosHTML;
}