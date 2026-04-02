const express = require("express")
const mysql = require("mysql2")
const cors = require("cors")

const app = express()

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "user-12910",
  database: "login_trabalho"
})

db.connect((err) => {
  if(err){
    console.log("Erro ao conectar no banco", err)
  } else {
      console.log("Banco conectado com sucesso")
  }
  
})

// CADASTRO
app.post("/cadastro", (req, res) => {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.json({ sucesso: false, msg: "Preencha todos os campos" });
  }

  const sql = "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)";

  db.query(sql, [nome, email, senha], (err) => {
  if (err) {
    console.log(err)
   return res.json({ sucesso: false, msg: "Erro ao cadrastrar!" });
}

    res.json({ sucesso: true, msg: "Cadastro realizado!" });
  });
});

// LOGIN
app.post("/login", (req, res) => {
  const { email, senha } = req.body;

  const sql = "SELECT * FROM usuarios WHERE email=? AND senha=?";

  db.query(sql, [email, senha], (err, result) => {
  if (err) {
    console.log(err)
    return res.json({ sucesso: false, msg: "Erro no servidor" });
  }

  if (result.length > 0) {
    res.json({
      sucesso: true,
      msg: "Login realizado com sucesso"
    });
  }else {
    res.json({
      sucesso: false,
      msg: "Email ou senha inválidos"
    });
  }
});
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000")
});