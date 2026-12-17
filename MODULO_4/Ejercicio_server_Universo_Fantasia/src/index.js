//  IMPORT

const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
require("dotenv").config();

// CONFIGURACION EXPRESS

const server = express();

const port = process.env.PORT || 3000;

server.use(cors());
server.use(express.json({ limit: "25mb" }));

// CONFIGURACION MYSQL

const getConnection = async () => {
  const dataConnection = {
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    port: process.env.MYSQL_PORT,
    database: process.env.MYSQL_DB,
  };
  const conn = await mysql.createConnection(dataConnection);
  await conn.connect();
  return conn;
};

// CONFIGURACION BCRYPT Y JWT

// INICIAMOS EXPRESS

server.listen(port, () => {
  console.log("Servidor arrancado");
});

// ENDPOINTS API

server.get("/", (req, res) => {
  console.log("Funcionando");
});

server.get("/api/magas/:id", async (req, res) => {
  try {
    const conn = await getConnection();

    // MODIFICAR CONSULTA CON JOIN PARA OBTENER MÁS DATOS
    const queryOneMaga = "SELECT * FROM magas WHERE id = ?";

    const [result] = await conn.query(queryOneMaga, [req.params.id]);

    await conn.end();
    res.json({ success: true, data: result[0] });
  } catch (error) {
    res.json({ succes: false, error: error.message });
  }
});

server.get("/api/magas", async (req, res) => {
  try {
    const conn = await getConnection();

    const queryMagas = "SELECT * FROM magas";

    const [result] = await conn.query(queryMagas);

    await conn.end();
    res.json({ success: true, data: result });
  } catch (error) {
    res.json({ succes: false, error: error.message });
  }
});

server.post("/api/magas", async (req, res) => {
  if (!req.body.name) {
    return res
      .status(400)
      .json({ success: false, error: "Se espera el campo nombre" });
  }
  if (!req.body.specialty) {
    return res.status(400).json({
      success: false,
      error: "Se espera el campo de especialidad",
    });
  }
  if (!req.body.loyalty) {
    return res
      .status(400)
      .json({ success: false, error: "Se espera el campo varita" });
  }
  if (!req.body.mastery) {
    return res
      .status(400)
      .json({ success: false, error: "Se espera el campo maestria" });
  }
  if (!req.body.fk_school_of_magic) {
    return res
      .status(400)
      .json({ success: false, error: "Se espera el campo de la escuela de magas" });
  }
  try {
    const conn = await getConnection();

    const queryInsertMaga =
      "INSERT INTO magas(name,specialty,loyalty,mastery,fk_school_of_magic) VALUES (?,?,?,?,?)";

    const [result] = await conn.execute(queryInsertMaga, [
      req.body.name,
      req.body.specialty,
      req.body.loyalty,
      req.body.mastery,
      req.body.mastery,
      req.body.fk_school_of_magic,
    ]);

    await conn.end();
    res.json({ success: true, id: result.insertId });
  } catch (error) {
    res.status(500).json({ succes: false, error: error.message });
  }
});

server.put("/api/magas/:id", async (req, res) => {
  if (!req.body.name) {
    return res
      .status(400)
      .json({ success: false, error: "Se espera el campo nombre" });
  }
  if (!req.body.specialty) {
    return res.status(400).json({
      success: false,
      error: "Se espera el campo de especialidad",
    });
  }
  if (!req.body.loyalty) {
    return res
      .status(400)
      .json({ success: false, error: "Se espera el campo nombre" });
  }
  if (!req.body.mastery) {
    return res
      .status(400)
      .json({ success: false, error: "Se espera el campo nombre" });
  }
  if (!req.body.fk_school_of_magic) {
    return res
      .status(400)
      .json({ success: false, error: "Se espera el campo nombre" });
  }
  try {
    const conn = await getConnection();

    const queryUpdateMaga =
      "UPDATE magas SET name = ?,specialty= ?,loyalty= ?,mastery= ?,fk_school_of_magic= ? WHERE id= ?;";

    const [result] = await conn.execute(queryUpdateMaga, [
      req.body.name,
      req.body.specialty,
      req.body.loyalty,
      req.body.mastery,
      req.body.mastery,
      req.body.fk_school_of_magic,
      req.params.id,
    ]);

    await conn.end();
    if (result.affectedRows === 1) {
      res.json({ success: true });
    } else {
      res
        .status(400)
        .json({ success: false, error: "No se pudieron cambiar los datos" });
    }
  } catch (error) {
    res.status(500).json({ succes: false, error: error.message });
  }
});


server.delete("/api/magas/:id", async (req, res) => {

  try {
    const conn = await getConnection();

    const queryDeleteMaga =
      "DELETE FROM magas WHERE id = ? LIMIT 1";

    const [result] = await conn.execute(queryDeleteMaga, [
     req.params.id
    ]);

    await conn.end();
     if (result.affectedRows === 1) {
      res.json({ success: true });
    } else {
      res
        .status(400)
        .json({ success: false, error: "No se pudieron borrar los datos" });
    }
  } catch (error) {
    res.status(500).json({ succes: false, error: error.message });
  }
});

// ENDPOINT FICHEROS DINÁMICOS

// SERVISORES ESTÁTICOS
