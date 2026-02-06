import * as model from '../models/foodModel.js';

export const getAll = async (req, res) => {
    try {
        const foods = await model.findAll(req.query);

        if (!foods|| foods.length === 0) {
            return res.status(200).json({
                message: 'Não tem nenhuma comidapor aqui!.',
                foods
            });
        }
        res.status(200).json({
            total: foods.length,
            message: "Lista de comidas",
            foods
        })
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({
            error: 'Erro ao buscar registros'
        });
    }
};

export const create = async (req, res) => {
    try {
        const { name, description, price, category, aviable } = req.body

        if (!name|| !description || !price || !category || !aviable) {
            return res.status(400).json({
                total: 0,
                message: 'Campos obrigatórios não informados',
                status: 400
            });
        }

        const dados = await model.create({
            name,
            description,
            price: parseFloat(price),
            category,
            aviable,
        });

        const camposObrigatorios = ['name', 'description', 'price', 'category', 'aviable'];

        const faltando = camposObrigatorios.filter(campo => !dados[campo]);

        if (faltando.length > 0) {
            return res.status(400).json({
                message: `Campos obrigatórios não informados: ${faltando.join(', ')}`,
            });
        }

        const newFood = await  foodModel.create(req.body);

        res.status(201).json({
            message: 'Comida cadastrada com sucesso!',
            food: newFood,
        });
    } catch (error) {
        console.error('Erro ao criar:', error);
        res.status(500).json({
            error: 'Erro interno no servidor ao salvar o registro.',
            detalhes: error.message,
            status: 500
        });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        }

        const data = await model.findById(id);
        if (!data) {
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
        const { id } = parseInt(req.params.id);
        const dados = req.body;
        const foodExiste = await foodModel.findById(id);

        if (!foodExiste) {
            return res.status(404).json({
                message: 'Comida não encontrada!',
                status: 404
            });
        }

        await foodModel.update(id, dados);

        res.status(200).json({
            message: 'Comida atualizada com sucesso!',
            food: { id, ...dados },
        });
    }
    catch (error) {
        res.status(500).json({
            error: 'Erro interno do servidor ao atualizar o registro.',
            detalhes: error.message,
            status: 500
        });
    }
};


export const remove = async (req, res) => {
    try {
        const { id } = parseInt(req.params.id);
        const food = await foodModel.findById(id);

        if(!food) {
            return res.status(404).json({
                error: 'Comida não encontrada',
                status: 404
            });
        }

        await foodModel.remove(id);

        res.status(200).json({
            message: 'Comida deletada com sucesso!',
            food,
        });
    } catch (error) {
        res.status(500).json({
            error: 'Erro ao deletar registro',
            detalhes: error.message,
            status: 500
        });
    }
};
