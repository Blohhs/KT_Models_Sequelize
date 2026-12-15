const { sequelize, Category, Product } = require('./models');

async function seed() {
  await sequelize.sync({ force: true });

  const categories = await Category.bulkCreate([
    { name: 'Электроника' },
    { name: 'Одежда' },
    { name: 'Книги' },
    { name: 'Спорт' },
  ]);

  const byName = Object.fromEntries(categories.map(c => [c.name, c.id]));

  await Product.bulkCreate([
    { name: 'Смартфон', price: 25000, categoryId: byName['Электроника'] },
    { name: 'Наушники', price: 3500, categoryId: byName['Электроника'] },
    { name: 'Футболка', price: 900, categoryId: byName['Одежда'] },
    { name: 'Джинсы', price: 2800, categoryId: byName['Одежда'] },
    { name: 'Роман', price: 650, categoryId: byName['Книги'] },
    { name: 'Гантели', price: 1200, categoryId: byName['Спорт'] },
  ]);

  console.log('Seed завершён');
  await sequelize.close();
}

seed().catch((err) => {
  console.error('Ошибка seed:', err);
  process.exit(1);
});