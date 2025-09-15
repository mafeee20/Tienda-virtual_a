import mongoose from "mongoose";
import Cliente from "../../domain/models/Cliente.js";

const ClienteSchema = new mongoose.Schema({
    name: String,
    email: String,
    whatsapp: String,
});

const ClienteModel = mongoose.model("Cliente", ClienteSchema); //creamos el modelo de la base de datos

class ClienteRepositoryMongo {
    async create(clienteData) {
        const cliente = new  ClienteModel (clienteData);
        return await cliente.save();
    }

    async findAll() {
        return await ClienteModel.find();
    }

    async findById(id) {
        return await ClienteModel.findById(id);
    }
    
    async update(id, clienteData) {
        return await ClienteModel.findByIdAndUpdate(id, clienteData, { new: true });
    }

    async delete(id) {
        return await ClienteModel.findByIdAndDelete(id);
    }



}

export default ClienteRepositoryMongo;