export default class Cl_vEmpresa {
    vista;
    lbltotalHombres;
    lblporcenMujeres;
    btAceptar;
    lblRegistro;
    constructor() {
        this.vista = document.getElementById("vEmpresa");
        this.lbltotalHombres = document.getElementById("Empresa_lblTotalHombres");
        this.lblporcenMujeres = document.getElementById("Empresa_lblPorcentajeMujeres");
        this.btAceptar = document.getElementById("Empresa_btAceptar");
        this.lblRegistro = document.getElementById("Empresa_lblRegistro");
        this.mostrar();
    }
    reportar({ calcular, personas }) {
        this.lbltotalHombres.innerText = `${calcular.totalHombres()}`;
        this.lblporcenMujeres.innerText = `${calcular.porcenMujeres().toFixed(2)}%`;
        this.lblRegistro.innerText = `${calcular.registro()}`;
    }
    mostrar() {
        this.vista.hidden = false;
    }
    ocultar() {
        this.vista.hidden = true;
    }
}
