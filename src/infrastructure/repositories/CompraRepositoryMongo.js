import mongoose from "mongoose";
import Compra from "../../domain/models/Compra.js";

const CompraSchema = new mongoose.Schema({
    cliente: String,
    telefono: String,
    fecha: Date,
    producto: String,
    cantidad: Number,
    precio: Number,
    domicilio: Boolean,
    direccion: Object,
    total: Number,
});

const CompraModel = mongoose.model("Compra", CompraSchema); //creamos el modelo de la base de datos

class CompraRepositoryMongo {
    async create(compraData) {
        const compra = new  CompraModel (compraData);
        return await compra.save();
    }

    async findAll() {
        return await CompraModel.find();
    }

    async findById(id) {
        return await CompraModel.findById(id);
    }
    
    async update(id, compraData) {
        return await CompraModel.findByIdAndUpdate(id, compraData, { new: true });
    }

    async delete(id) {
        return await CompraModel.findByIdAndDelete(id);
    }



}

export default CompraRepositoryMongo;