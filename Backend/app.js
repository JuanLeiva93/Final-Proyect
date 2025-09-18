const express = require("express");
const cors = require("cors");
const app = express();
const proveedoresRoutes = require("./proveedores");

app.use(express.json());
app.use(cors());
app.use("/proveedores", proveedoresRoutes);

const PORT = 3000;


app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});