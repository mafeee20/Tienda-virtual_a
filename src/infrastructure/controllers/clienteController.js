import ClienteRepositoryMongo from "../repositories/ClienteRepositoryMongo.js";
import CreateCliente from "../../application/use-cases/clientes/CreateCliente.js";
import GetClientes from "../../application/use-cases/clientes/GetClientes.js";
import GetClienteById from "../../application/use-cases/clientes/GetClienteById.js";
import UpdateCliente  from "../../application/use-cases/clientes/UpdateCliente.js";
import DeleteCliente  from "../../application/use-cases/clientes/DeleteCliente.js";

// POST /cliente
const clienteRepository = new ClienteRepositoryMongo();

export const createCliente = async (req, res) => {
    try{
        const createCliente = new CreateCliente(clienteRepository);
        const cliente = await createCliente.execute(req.body); //ejecutamos el usecase para crear la compra
        res.status(201).json(cliente);
    }catch(err){
        res.status(500).json({ error: err.message });
    }
};

// GET /clientes
export const getClientes = async (req, res) => {
  try {
    const getClientes = new GetClientes(clienteRepository);
    const clientes = await getClientes.execute();
    res.json(clientes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /clientes/:id
export const getClienteById = async (req, res) => {
  try {
    const getClienteById = new GetClienteById(clienteRepository);
    const cliente = await getClienteById.execute(req.params.id);
    if (!cliente) return res.status(404).json({ message: "Cliente no encontrado" });
    res.json(cliente);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } 
};

// PUT /clientes/:id
export const updateCliente = async (req, res) => {
  try {
    const updateCliente = new UpdateCliente(clienteRepository);
    const cliente = await updateCliente.execute(req.params.id, req.body);
    if (!cliente) return res.status(404).json({ message: "Cliente no encontrado" });
    res.json(cliente);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /clientes/:id
export const deleteCliente = async (req, res) => {
  try {
    const deleteCliente = new DeleteCliente(clienteRepository);
    const result = await deleteCliente.execute(req.params.id);
    if (!result) return res.status(404).json({ message: "Cliente no encontrado" });
    res.json({ message: "Cliente eliminado correctamente" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

