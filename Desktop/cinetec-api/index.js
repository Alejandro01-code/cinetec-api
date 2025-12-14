const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Datos en memoria (modo académico)
let usuarios = [];

// Ruta para listar usuarios
app.get("/usuario/listar", (req, res) => {
    res.json(usuarios);
});

// Ruta para registrar usuario
app.post("/usuario/registrar", (req, res) => {
    const usuario = {
        idusuario: usuarios.length + 1,
        nombres: req.body.nombres,
        apellidos: req.body.apellidos,
        correo: req.body.correo,
        contrasenia: req.body.contrasenia,
        activa: true
    };

    usuarios.push(usuario);
    res.json(usuario);
});

app.post("/usuario/loginchecking", (req, res) => {
  const { correo, contrasenia } = req.body;

  const usuario = usuarios.find(
    u => u.correo === correo && u.contrasenia === contrasenia
  );

  if (!usuario) {
    return res.json({});
  }

  res.json(usuario);
});


// Puerto para Render o local
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("API CINETEC activa en puerto " + PORT);
});
