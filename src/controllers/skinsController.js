import dados from "../models/dados.js";
const { skins } = dados;

// Rota GET - Lista todas as skins
const getAllSkins = (req, res) => {
    res.status(200).json({
        total: skins.length,
        skins: skins
    });

    // Rota GETBYID - Lista Carro pelo ID

}

const getSkinById = (req, res) => {
    const { id } = req.params;

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "O ID deve ser um número válido!"
        });
    }

    const skin = skins.find(s => s.id === parseInt(id));

    if (!skin) {
        return res.status(404).json({
            success: false,
            message: "Skin não encontrada nos registros do game!"
        });
    }

    res.status(200).json({
        success: true,
        skin: skin
    });
};

// Rota POST - Cria nova Skin
const createSkin = (req, res) => {
    const { nome, jogo, raridade, preco, categoria, dataLancamento, popularidade, disponivel} = req.body;

    if (!nome || !jogo || !raridade || !preco|| !categoria || !dataLancamento || !popularidade || !disponivel) {
        return res.status(400).json({
            success: false,
            message: "Nome, jogo, raridade, preço, categoria, data de lançamento, popularidade e disponibilidade são obrigatórios!"
        });
    }

    const novoId = skins.length + 1;

    const novaSkin = {
        id: novoId,
        nome,
        jogo: jogo,
        raridade: raridade,
        preco: preco,
        categoria: categoria,
        dataLancamento: dataLancamento,
        popularidade: popularidade,
        disponivel: disponivel
};

    skins.push(novaSkin);

    res.status(201).json({
        success: true,
        message: "Skin cadastrado com sucesso!",
        skin: novaSkin
    });
};

export { getAllSkins, getSkinById, createSkin };