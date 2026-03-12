export default class Cl_vEmpleado {
    vista: HTMLElement;
    inNombre: HTMLInputElement;
    inSexo: HTMLInputElement
    btAceptar: HTMLButtonElement;
    btCancelar: HTMLButtonElement;

    constructor() {
        this.vista = document.getElementById("Empleado") as HTMLElement;
        this.inNombre = document.getElementById("Empleado_inNombre") as HTMLInputElement;
        this.inSexo = document.getElementById("Empleado_inSexo") as HTMLInputElement;
        this.btAceptar = document.getElementById("Empleado_btAceptar") as HTMLButtonElement;
        this.btCancelar = document.getElementById("Empleado_btCancelar") as HTMLButtonElement;
        this.mostrar();
    }

    get nombre(): string {
        return this.inNombre.value;
    }

    get sexo(): string {
        return this.inSexo.value;
    }

    mostrar(): void {
        this.vista.hidden = false;
    }

    ocultar(): void {
        this.vista.hidden = true;
    }
}
    