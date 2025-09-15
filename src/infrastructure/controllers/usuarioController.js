import UsuarioRepositoryMongo from "../repositories/UsuarioRepositoryMongo.js";
import CreateUsuario from "../../application/use-cases/usuarios/CreateUsuario.js";
import GetUsuarios from "../../application/use-cases/usuarios/GetUsuarios.js";
import GetUsuarioById from "../../application/use-cases/usuarios/GetUsuarioById.js";
import UpdateUsuario  from "../../application/use-cases/usuarios/UpdateUsuario.js";
import DeleteUsuario from "../../application/use-cases/usuarios/DeleteUsuario.js";

// POST /usuarios
const usuarioRepository = new UsuarioRepositoryMongo();

export const createUsuario = async (req, res) => {
    try{
        const createUsuario = new CreateUsuario(usuarioRepository);
        const usuario = await createUsuario.execute(req.body); //ejecutamos el usecase para crear la compra
        res.status(201).json(usuario);
    }catch(err){
        res.status(500).json({ error: err.message });
    }
};

// GET /usuarios
export const getUsuarios = async (req, res) => {
  try {
    const getUsuarios = new GetUsuarios(usuarioRepository);
    const usuarios = await getUsuarios.execute();
    res.json(usuarios);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /usuarios/:id
export const getUsuarioById = async (req, res) => {
  try {
    const getUsuarioById = new GetUsuarioById(usuarioRepository);
    const usuario = await getUsuarioById.execute(req.params.id);
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json(usuario);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } 
};

// PUT /usuarios/:id
export const updateUsuario = async (req, res) => {
  try {
    const updateUsuario = new UpdateUsuario(usuarioRepository);
    const usuario = await updateUsuario.execute(req.params.id, req.body);
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json(usuario);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /usuarios/:id
export const deleteUsuario = async (req, res) => {
  try {
    const deleteUsuario = new DeleteUsuario(usuarioRepository);
    const result = await deleteUsuario.execute(req.params.id);
    if (!result) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json({ message: "Usuario eliminado correctamente" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

