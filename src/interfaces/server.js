import express from "express";
import compraRoutes from "../infrastructure/routes/compraRoutes.js";
import clienteRoutes from "../infrastructure/routes/clienteRoutes.js";
import usuarioRoutes from "../infrastructure/routes/usuarioRoutes.js";

const app = express();

app.use(express.json());

app.use("/api/compras", compraRoutes);
app.use("/api/clientes", clienteRoutes);
app.use("/api/usuarios", usuarioRoutes);

export default app;