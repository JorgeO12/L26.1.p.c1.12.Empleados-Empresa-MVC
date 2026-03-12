import Cl_mEmpleado from "./Cl_mEmpleado";

export default  class Cl_mEmpresa {
    private cntHombres: number;
    private cntMujeres: number;
    private totalEmpleados: number;

    constructor() {
        this.cntHombres = 0;
        this.cntMujeres = 0;
        this.totalEmpleados = 0;
    }

    procesar(e: Cl_mEmpleado) {
        if (e.sexo === "F") {
            this.cntMujeres++;
        } else {
            this.cntHombres++;
        }
        this.totalEmpleados++;
    }

    totalHombres(): number {
        return this.cntHombres;
    }

    porcenMujeres(): number {
        return (this.cntMujeres / this.totalEmpleados) * 100;
    }

    total(): number {
        return this.totalEmpleados;
    }

    registro(): number {
        return this.totalEmpleados;
    }
}