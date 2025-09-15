import mongoose from "mongoose";
import Usuario from "../../domain/models/Usuario.js";

const UsuarioSchema = new mongoose.Schema({
    email: String,
    password: String,
    rol: String,
    status: String,
});

const UsuarioModel = mongoose.model("Usuario", UsuarioSchema); //creamos el modelo de la base de datos

class UsuarioRepositoryMongo {
    async create(usuarioData) {
        const usuario = new  UsuarioModel (usuarioData);
        return await usuario.save();
    }

    async findAll() {
        return await UsuarioModel.find();
    }

    async findById(id) {
        return await UsuarioModel.findById(id);
    }
    
    async update(id, usuarioData) {
        return await UsuarioModel.findByIdAndUpdate(id, usuarioData, { new: true });
    }

    async delete(id) {
        return await UsuarioModel.findByIdAndDelete(id);
    }



}

export default UsuarioRepositoryMongo;