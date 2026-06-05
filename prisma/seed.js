const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const sampleGames = [
  {
    title: 'Hades',
    genre: 'Roguelike',
    platform: 'PC',
    status: 'PLAYING',
    score: 9,
    review: 'Combate fluido y narrativa excelente.',
  },
  {
    title: 'The Legend of Zelda: Breath of the Wild',
    genre: 'Aventura',
    platform: 'Switch',
    status: 'COMPLETED',
    score: 10,
    review: 'Mundo abierto memorable.',
  },
  {
    title: 'Elden Ring',
    genre: 'Action RPG',
    platform: 'PS5',
    status: 'PENDING',
  },
];

async function main() {
  const count = await prisma.game.count();
  if (count > 0) {
    console.log('La base de datos ya tiene juegos; seed omitido.');
    return;
  }

  await prisma.game.createMany({ data: sampleGames });
  console.log(`Seed completado: ${sampleGames.length} juegos de ejemplo.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
