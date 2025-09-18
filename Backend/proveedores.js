const express = require("express");
const app = express.Router();

let proveedores = [];

// Obtener el "GET" de todos los proveedores
app.get("/", (req, res) => {
  res.json(proveedores);
});

// Obtener el "GET" de un proveedor por CIF
app.get("/:cif", (req, res) => {
  const proveedor = proveedores.find(p => p.cif === req.params.cif);
  proveedor ? res.json(proveedor) : res.status(404).json({ mensaje: "No se encontró proveedor con ese CIF" });
});

// Hacer un POST de un proveedor (crear un proveedor)
app.post("/", (req, res) => {
  const nuevo = req.body;
  if (proveedores.find(p => p.cif === nuevo.cif)) {
    return res.status(400).json({ mensaje: "Ya existe un proveedor con ese CIF" });
  }
  proveedores.push(nuevo);
  res.status(201).json(nuevo);
});

// Usar PUT con un proveedor (modificar proveedor existente) 
app.put("/:cif", (req, res) => {
  const index = proveedores.findIndex(p => p.cif === req.params.cif);
  if (index === -1) return res.status(404).json({ mensaje: "No se encontró proveedor con ese CIF" });
  proveedores[index] = { ...proveedores[index], ...req.body };
  res.json(proveedores[index]);
});

// Usar DELETE con un proveedor (eliminar proveedor existente)
app.delete("/:cif", (req, res) => {
  const index = proveedores.findIndex(p => p.cif === req.params.cif);
  if (index === -1) return res.status(404).json({ mensaje: "No se encontró proveedor con ese CIF" });
  proveedores.splice(index, 1);
  res.json({ mensaje: "Se ha eliminado al proveedor" });
});

module.exports = app;