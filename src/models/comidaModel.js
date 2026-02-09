import prisma from '../utils/prismaClient.js';

export const create = async (data) => {
    return await prisma.comida.create({ data });
};

export const findAll = async (filters = {}) => {
    const { name, description, price, category, aviable } = filters;
    const where = {};

    if (name) {
        where.name = {
            contains: filters.name,
            mode: 'insensitive',
        };
    }

    if (description) {
        where.description = {
            contains: filters.description,
            mode: 'insensitive',
        };
    }

    if (category) {
        where.category = filters.category;
    }


    if (price !== undefined) {
        where.price = parseFloat(price);
    }

    if (aviable !== undefined) {
        where.available = aviable === 'true' || aviable === true;
    }

    return await prisma.comida.findMany({
        where,
        orderBy: { id: 'asc' },
    });
};

export const findById = async (id) => {
    return await prisma.comida.findUnique({
        where: { id: Number(id) },
    });
};

export const update = async (id, data) => {
    return await prisma.comida.update({
        where: { id: Number(id) },
        data: {
            ...(data.name && { name: data.name }),
            ...(data.description && { description: data.description }),
            ...(data.price && { price: data.price }),
            ...(data.available && { available: data.available }), 
            ...(data.category && { category: data.category }),
        },
    });
};

export const remove = async (id) => {
    return await prisma.comida.delete({
        where: { id: Number(id) },
    });
};
