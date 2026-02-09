import * as model from '../models/comidaModel.js';

export const getAll = async (req, res) => {
    try {
        const comidas = await model.findAll(req.query);

        if (!comidas|| comidas.length === 0) {
            return res.status(200).json({
                message: 'Nenhum registro encontrado.',
                comidas
            });
        }
        res.status(200).json({comidas})
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({
            error: 'Erro ao buscar registros'
        });
    }
};

export const create = async (req, res) => {

    console.log("BODY RECEBIDO:", req.body)
    try {
        const { name, description, price, category, available } = req.body

        if (!name|| !description || !price || !category || !available) {
            return res.status(400).json({
                total: 0,
                message: 'Campos obrigatórios não informados',
                status: 400
            });
        }

        const novaComida = await model.create({
            name,
            description,
            price: parseFloat(price),
            category,
            available,
        });

        res.status(201).json({
            message: 'Registro cadastrado com sucesso!',
            comida: novaComida,
        });
    }  catch (error) {
        console.error('Erro ao criar:', error);
        res.status(500).json({ error: 'Erro interno no servidor ao salvar o registro.' });
    }
};


export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        }

        const comida = await model.findById(id);
        if (!comida) {
            return res.status(404).json({ error: 'Registro não encontrado.' });
        }
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar registro' });
    }
};


export const update = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const dados = req.body;
        const comidaExiste = await model.findById(id);

        if (!comidaExiste) {
            return res.status(404).json({
                message: 'Comida não encontrada!',
                status: 404
            });
        }

        await model.update(id, dados);

        res.json({
            message: `O registro "${data.nome}" foi atualizado com sucesso!`,
            data,
        });
    }
    catch (error) {
        console.error('Erro ao atualizar:', error);
        res.status(500).json({ error: 'Erro ao atualizar registro' });
    }
};


export const remove = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const comida = await model.findById(id);

        if(!comida) {
            return res.status(404).json({
                error: 'Comida não encontrada',
                status: 404
            });
        }

        await model.remove(id);

    res.json({
            message: `O registro "${exists.nome}" foi deletado com sucesso!`,
            deletado: exists,
        });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        res.status(500).json({ error: 'Erro ao deletar registro' });
    }
};