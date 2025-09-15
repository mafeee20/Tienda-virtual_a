import CompraRepositoryMongo from "../repositories/CompraRepositoryMongo.js";
import CreateCompra from "../../application/use-cases/compras/CreateCompra.js";
import GetCompras from "../../application/use-cases/compras/GetCompras.js";
import GetCompraById from "../../application/use-cases/compras/GetCompraById.js";
import UpdateCompra from "../../application/use-cases/compras/UpdateCompra.js";
import DeleteCompra from "../../application/use-cases/compras/DeleteCompra.js";

// POST /compras
const compraRepository = new CompraRepositoryMongo();

export const createCompra = async (req, res) => {
    try{
        const createCompra = new CreateCompra(compraRepository);
        const compra = await createCompra.execute(req.body); //ejecutamos el usecase para crear la compra
        res.status(201).json(compra);
    }catch(err){
        res.status(500).json({ error: err.message });
    }
};

// GET /compras
export const getCompras = async (req, res) => {
  try {
    const getCompras = new GetCompras(compraRepository);
    const compras = await getCompras.execute();
    res.json(compras);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /compras/:id
export const getCompraById = async (req, res) => {
  try {
    const getCompraById = new GetCompraById(compraRepository);
    const compra = await getCompraById.execute(req.params.id);
    if (!compra) return res.status(404).json({ message: "Compra no encontrada" });
    res.json(compra);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /compras/:id
export const updateCompra = async (req, res) => {
  try {
    const updateCompra = new UpdateCompra(compraRepository);
    const compra = await updateCompra.execute(req.params.id, req.body);
    if (!compra) return res.status(404).json({ message: "Compra no encontrada" });
    res.json(compra);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /compras/:id
export const deleteCompra = async (req, res) => {
  try {
    const deleteCompra = new DeleteCompra(compraRepository);
    const result = await deleteCompra.execute(req.params.id);
    if (!result) return res.status(404).json({ message: "Compra no encontrada" });
    res.json({ message: "Compra eliminada correctamente" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

