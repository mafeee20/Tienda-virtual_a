import { Router } from 'express';
import { createCompra, getCompras, getCompraById, updateCompra, deleteCompra } from '../controllers/compraController.js';

const router = Router();

router.post("/", createCompra);

router.get("/", getCompras);

router.get("/:id", getCompraById);

router.put("/:id", updateCompra);

router.delete("/:id", deleteCompra);

export default router;
