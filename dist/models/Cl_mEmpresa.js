export default class Cl_mEmpresa {
    cntHombres;
    cntMujeres;
    totalEmpleados;
    constructor() {
        this.cntHombres = 0;
        this.cntMujeres = 0;
        this.totalEmpleados = 0;
    }
    procesar(e) {
        if (e.sexo === "F") {
            this.cntMujeres++;
        }
        else {
            this.cntHombres++;
        }
        this.totalEmpleados++;
    }
    totalHombres() {
        return this.cntHombres;
    }
    porcenMujeres() {
        return (this.cntMujeres / this.totalEmpleados) * 100;
    }
    total() {
        return this.totalEmpleados;
    }
    registro() {
        return this.totalEmpleados;
    }
}
