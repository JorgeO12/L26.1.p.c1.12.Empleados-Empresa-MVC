import Cl_mEmpleado from "../models/Cl_mEmpleado.js";
import Cl_mEmpresa from "../models/Cl_mEmpresa.js";

export default class Cl_vEmpresa {
    vista: HTMLElement;
    lbltotalHombres: HTMLLabelElement;
    lblporcenMujeres: HTMLLabelElement;
    btAceptar: HTMLButtonElement;
    lblRegistro: HTMLLabelElement;

    constructor() {
        this.vista = document.getElementById("vEmpresa") as HTMLElement;
        this.lbltotalHombres = document.getElementById("Empresa_lblTotalHombres") as HTMLLabelElement;
        this.lblporcenMujeres = document.getElementById("Empresa_lblPorcentajeMujeres") as HTMLLabelElement;
        this.btAceptar = document.getElementById("Empresa_btAceptar") as HTMLButtonElement;
        this.lblRegistro = document.getElementById("Empresa_lblRegistro") as HTMLLabelElement;
        this.mostrar();
    
    }

    reportar({calcular, personas}: {calcular: Cl_mEmpresa, personas: Cl_mEmpleado}): void {
        this.lbltotalHombres!.innerText = `${calcular.totalHombres()}`;
        this.lblporcenMujeres!.innerText = `${calcular.porcenMujeres().toFixed(2)}%`;
        this.lblRegistro!.innerText = `${calcular.registro()}`;
    }

    mostrar(): void {
        this.vista.hidden = false;
    }

    ocultar(): void {
        this.vista.hidden = true;
    }
}