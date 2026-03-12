import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import Cl_vEmpresa from "../views/Cl_vEmpresa.js";
import Cl_cEmpleado from "./Cl_cEmpleado.js";

export default class Cl_cEmpresa {
    
    private vEmpresa = new Cl_vEmpresa();
    private mEmpresa = new Cl_mEmpresa();

    constructor() {
        
        this.vEmpresa.btAceptar.onclick = () => this.procesa();
    }

    procesa() {
        
        new Cl_cEmpleado({
            callback: (empleado) => {
                
                if (empleado !== null) {
                   
                    this.mEmpresa.procesar(empleado);
                    
                    
                    this.vEmpresa.reportar({ calcular: this.mEmpresa, personas: empleado });
                }
            }
        });
    }
}
        
