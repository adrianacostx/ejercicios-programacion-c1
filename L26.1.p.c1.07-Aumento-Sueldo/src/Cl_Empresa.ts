import Cl_Personal from './Cl_Personal.js';

export default class Cl_Empresa {
  private acAdicional: number;

  constructor() {
    this.acAdicional = 0;
  }

  procesarPersonal(personal: Cl_Personal): void {
    this.acAdicional += personal.aumento();
    
  }

  totalAdicional(): number {
    return this.acAdicional;
  }


}