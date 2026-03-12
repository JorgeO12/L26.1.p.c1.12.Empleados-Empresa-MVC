import Cl_mEmpleado from "../models/Cl_mEmpleado.js";
import Cl_vEmpleado from "../views/Cl_vEmpleado.js";

export default class Cl_cEmpleado {
    
    private vista: Cl_vEmpleado = new Cl_vEmpleado(); 
    
    
    callback: (e: Cl_mEmpleado | null) => void;

    constructor({callback}: {callback: (e: Cl_mEmpleado | null) => void}) {
        this.callback = callback;
        this.vista.btAceptar.onclick = () => this.btAceptarOnClick();
        this.vista.btCancelar.onclick = () => this.btCancelarOnClick();
    }

    btCancelarOnClick() { 
        this.callback(null);
        this.vista.ocultar();
    }

    btAceptarOnClick() {
        this.callback(new Cl_mEmpleado(this.vista.nombre, this.vista.sexo));
        this.vista.ocultar();
    }
}