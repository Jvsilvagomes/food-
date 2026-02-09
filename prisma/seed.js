import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.comida.deleteMany();

    await prisma.comida.createMany({
        data: [
            {
                name: 'Hambúrguer Artesanal',
                description: 'Hambúrguer de carne bovina com queijo e molho especial',
                price: 28.9,
                aviable: 'yes',
                category: 'Lanches',
            },
            {
                name: 'Pizza Margherita',
                description: 'Pizza clássica com molho de tomate, mussarela e manjericão',
                price: 45.0,
                aviable: 'yes',
                category: 'Pizzas',
            },
            {
                name: 'Lasanha à Bolonhesa',
                description: 'Lasanha com carne moída e molho de tomate',
                price: 39.9,
                aviable: 'yes',
                category: 'Massas',
            },
            {
                name: 'Coxinha de Frango',
                description: 'Coxinha crocante recheada com frango',
                price: 7.5,
                aviable: 'yes',
                category: 'Salgados',
            },
            {
                name: 'Pastel de Queijo',
                description: 'Pastel frito recheado com queijo',
                price: 6.0,
                aviable: 'no',
                category: 'Salgados',
            },
            {
                name: 'Sushi Combo',
                description: 'Combo com 12 peças de sushi',
                price: 52.9,
                aviable: 'yes',
                category: 'Japonesa',
            },
            {
                name: 'Salada Caesar',
                description: 'Salada com alface, frango grelhado e molho caesar',
                price: 26.0,
                aviable: 'yes',
                category: 'Saladas',
            },
            {
                name: 'Batata Frita',
                description: 'Porção de batata frita crocante',
                price: 18.5,
                aviable: 'yes',
                category: 'Acompanhamentos',
            },
            {
                name: 'Panqueca de Carne',
                description: 'Panqueca recheada com carne moída',
                price: 29.9,
                aviable: 'no',
                category: 'Massas',
            },
            {
                name: 'Açaí na Tigela',
                description: 'Açaí com banana, granola e mel',
                price: 22.0,
                aviable: 'yes',
                category: 'Sobremesas',
            },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
