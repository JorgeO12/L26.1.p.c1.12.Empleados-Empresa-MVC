export default class Cl_vEmpleado {
    vista;
    inNombre;
    inSexo;
    btAceptar;
    btCancelar;
    constructor() {
        this.vista = document.getElementById("Empleado");
        this.inNombre = document.getElementById("Empleado_inNombre");
        this.inSexo = document.getElementById("Empleado_inSexo");
        this.btAceptar = document.getElementById("Empleado_btAceptar");
        this.btCancelar = document.getElementById("Empleado_btCancelar");
        this.mostrar();
    }
    get nombre() {
        return this.inNombre.value;
    }
    get sexo() {
        return this.inSexo.value;
    }
    mostrar() {
        this.vista.hidden = false;
    }
    ocultar() {
        this.vista.hidden = true;
    }
}
