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

    if (!nome || !jogo || !raridade || !preco|| !categoria || !dataLancamento || !popularidade) {
        return res.status(400).json({
            success: false,
            message: "Nome, jogo, raridade, preço, categoria, data de lançamento e popularidade são obrigatórios!"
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

// Rota DELETE - Deleta uma Skin
const deleteSkin = (req, res) => {
    let id = parseInt(req.params.id);

    const skinParaRemover = skins.find(s => s.id === id);

    if (!skinParaRemover) {
        return res.status(404).json({
            seccess: false,
            message: `A Skin com o id ${id} não existe!`
        });
    }

    const skinsFiltradas = skins.filter(s => s.id !== id);

    skins.splice(0, skins.length, ...skinsFiltradas);

    res.status(200).json({
        success: true,
        message: "A Skin foi removida com sucesso!",
        skinRemovida: skinParaRemover
    });
};

// Rota PUT - Atualiza a Lista de Skins
const updateSkin = (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, jogo, raridade, preco, categoria, dataLancamento, popularidade, disponivel} = req.body;

    const idParaEditar = id;

    if(isNaN(idParaEditar)){
        return res.status(400).json({
            seccess: false,
            message: `O id deve ser um número válido.`
        })
    }
    
    const SkinExiste = skins.find(s => s.id === idParaEditar);
    if(!SkinExiste){
        return res.status(400).json({
            success: false,
            message: `A Skin com o id: ${idParaEditar} não existe!`
        })
    }

    const SkinsAtualizadas = skins.map(s => s.id === idParaEditar ? {
            ...s,
            ...(nome && { nome }),
            ...(jogo && { jogo }),
            ...(raridade && { raridade}),
            ...(preco && { preco }),
            ...(categoria && { categoria }),
            ...(dataLancamento && { dataLancamento }),
            ...(popularidade && { popularidade }),
            ...(disponivel && { disponivel })
        }
            :s
    );

    skins.splice(0, skins.length, ...SkinsAtualizadas);

    const skinEditada = skins.find(s => s.id === idParaEditar);
    res.status(200).json({
        success: true,
        message: `Dados atualizados com sucesso!!`,
        skin: skinEditada
    });
}

export { getAllSkins, getSkinById, createSkin, deleteSkin, updateSkin };