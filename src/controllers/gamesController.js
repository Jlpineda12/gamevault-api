const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getAll = async (req, res) => {
  const { title, genre, platform } = req.query;
  const games = await prisma.game.findMany({
    where: {
      title:    title    ? { contains: title    } : undefined,
      genre:    genre    ? { contains: genre    } : undefined,
      platform: platform ? { contains: platform } : undefined,
    },
    orderBy: { createdAt: 'desc' }
  });
  res.json(games);
};

exports.getOne = async (req, res) => {
  const game = await prisma.game.findUnique({ where: { id: Number(req.params.id) } });
  if (!game) return res.status(404).json({ error: 'Juego no encontrado' });
  res.json(game);
};

exports.create = async (req, res) => {
  const { title, genre, platform, status, score, review, releaseYear } = req.body;
  if (!title) return res.status(400).json({ error: 'El título es obligatorio' });
  const game = await prisma.game.create({ data: { title, genre, platform, status, score, review, releaseYear } });
  res.status(201).json(game);
};

exports.update = async (req, res) => {
  const game = await prisma.game.update({
    where: { id: Number(req.params.id) },
    data: req.body
  });
  res.json(game);
};

exports.remove = async (req, res) => {
  await prisma.game.delete({ where: { id: Number(req.params.id) } });
  res.status(204).send();
};

exports.getStats = async (req, res) => {
  const [total, byStatus, scores] = await Promise.all([
    prisma.game.count(),
    prisma.game.groupBy({ by: ['status'], _count: true }),
    prisma.game.findMany({ where: { score: { not: null } }, select: { score: true, genre: true } })
  ]);

  const avgScore = scores.length
    ? (scores.reduce((s, g) => s + g.score, 0) / scores.length).toFixed(2)
    : null;

  const genreCount = scores.reduce((acc, g) => {
    if (g.genre) acc[g.genre] = (acc[g.genre] || 0) + 1;
    return acc;
  }, {});
  const favoriteGenre = Object.entries(genreCount).sort((a, b) => b[1] - a[1])[0]?.[0] || null;

  res.json({ total, byStatus, avgScore: Number(avgScore), favoriteGenre });
};