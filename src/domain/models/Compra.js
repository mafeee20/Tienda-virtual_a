//clase compra pascalCase

class Compra { //entidad Compra
    constructor({id, cliente, telefono, fecha, producto, cantidad, precio, domicilio, direccion, total}){
        this.id = id;
        this.cliente = cliente;
        this.telefono = telefono;
        this.fecha = fecha;
        this.producto = producto;
        this.cantidad = cantidad;
        this.precio = precio;
        this.domicilio = domicilio;
        this.direccion = direccion;
        this.total = total;
    }
}

export default Compra;