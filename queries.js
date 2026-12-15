const { Op } = require('sequelize');
const { sequelize, Category, Product } = require('./models');

async function run() {
  await sequelize.sync();

  console.log('\n=== 1. Все товары с категориями ===');
  const all = await Product.findAll({
    include: [{ model: Category, as: 'category' }],
  });
  console.log(all.map(p => `${p.name} — ${p.price} (${p.category?.name})`));

  console.log('\n=== 2. Товар по id = 1 ===');
  const one = await Product.findByPk(1, {
    include: [{ model: Category, as: 'category' }],
  });
  console.log(one?.toJSON());

  console.log('\n=== 3. Товары дороже 1000 ===');
  const exp = await Product.findAll({
    where: { price: { [Op.gt]: 1000 } },
  });
  console.log(exp.map(p => `${p.name} — ${p.price}`));

  console.log('\n=== 4. Товары категории «Электроника» ===');
  const el = await Product.findAll({
    include: [{
      model: Category,
      as: 'category',
      where: { name: 'Электроника' },
    }],
  });
  console.log(el.map(p => `${p.name} — ${p.price}`));

  console.log('\n=== 5. Создать товар ===');
  const cat = await Category.findOne({ where: { name: 'Электроника' } });
  const created = await Product.create({
    name: 'Планшет',
    price: 18000,
    categoryId: cat.id,
  });
  console.log(created.toJSON());

  console.log('\n=== Все категории ===');
  const cats = await Category.findAll();
  console.log(cats.map(c => c.name));

  await sequelize.close();
}

run().catch((err) => {
  console.error('Ошибка запросов:', err);
  process.exit(1);
});