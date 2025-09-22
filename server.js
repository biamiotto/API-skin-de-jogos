import express from "express";
import dotenv from "dotenv";
import skinsRoutes from "./src/routes/skinsRoutes.js";

const app = express();
app.use(express.json());

dotenv.config();
const serverPort = process.env.PORT || 3001;

app.get("/", (req, res) => {
    res.send("O servidor está no ar, prepare-se para jogar! 🎮🕹️");
});

app.use("/skins", skinsRoutes);

app.listen(serverPort, () => {
    console.log(`Servidor Funcionando em http://localhost:${serverPort}`);
});