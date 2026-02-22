const express = require("express");
const mysql = require("mysql2");
const app = express();

app.use(express.json());
app.use(express.static(__dirname)); // sirve index.html

// Conexión a MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "furgosite_db"
});

db.connect(err => {
  if (err) {
    console.error("Error conectando a MySQL:", err);
    return;
  }
  console.log("Conectado a MySQL 🔥");
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000 🚀");
});

app.post("/api/cotizaciones", (req, res) => {
    const {
      cliente,
      tipo,
      base,
      iva,
      total,
      estado,
      motivo
    } = req.body;
  
    const sql = `
      INSERT INTO cotizacion
      (cliente, tipo, base, iva, total, estado, motivo, fecha)
      VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
    `;
  
    connection.query(
      sql,
      [cliente, tipo, base, iva, total, estado, motivo || null],
      (err, result) => {
        if (err) {
          console.error("Error al guardar:", err);
          return res.status(500).json({ error: "Error guardando cotización" });
        }
  
        res.json({ message: "Guardado correctamente", id: result.insertId });
      }
    );
  });