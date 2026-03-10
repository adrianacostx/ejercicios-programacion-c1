export default class Cl_Empresa {
    constructor() {
        this.acAdicional = 0;
    }
    procesarPersonal(personal) {
        this.acAdicional += personal.aumento();
    }
    totalAdicional() {
        return this.acAdicional;
    }
}
