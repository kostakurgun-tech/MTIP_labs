// task-2.js — Методи масивів

// Імпортуємо номер варіанту з config.js — він впливає на ціни товарів
import { VARIANT } from "./config.js";

// Вхідні дані — масив товарів інтернет-магазину.
// Ціни залежать від VARIANT, тому в кожного студента вони трохи відрізняються
const products = [
  {
    id: 1,
    name: "Ноутбук",
    price: 25000 + VARIANT * 100,
    category: "electronics",
    inStock: true,
  },
  {
    id: 2,
    name: "Навушники",
    price: 2500 + VARIANT * 10,
    category: "electronics",
    inStock: true,
  },
  {
    id: 3,
    name: "Футболка",
    price: 800 + VARIANT * 5,
    category: "clothing",
    inStock: false,
  },
  {
    id: 4,
    name: "Книга 'JavaScript'",
    price: 450 + VARIANT * 3,
    category: "books",
    inStock: true,
  },
  {
    id: 5,
    name: "Рюкзак",
    price: 1500 + VARIANT * 8,
    category: "accessories",
    inStock: true,
  },
  {
    id: 6,
    name: "Клавіатура",
    price: 3200 + VARIANT * 15,
    category: "electronics",
    inStock: false,
  },
  {
    id: 7,
    name: "Кросівки",
    price: 4200 + VARIANT * 20,
    category: "clothing",
    inStock: true,
  },
  {
    id: 8,
    name: "Книга 'TypeScript'",
    price: 520 + VARIANT * 4,
    category: "books",
    inStock: true,
  },
  {
    id: 9,
    name: "Чохол для телефону",
    price: 350 + VARIANT * 2,
    category: "accessories",
    inStock: true,
  },
  {
    id: 10,
    name: "Монітор",
    price: 12000 + VARIANT * 50,
    category: "electronics",
    inStock: true,
  },
];

// 2.1 Повертає назви товарів, що є в наявності.
// filter відбирає товари з inStock === true,
// map перетворює залишені об'єкти у їхні назви (рядки)
export function getAvailableProducts(products) {
  return products.filter((product) => product.inStock).map((product) => product.name);
}

// 2.2 Повертає товари вказаної категорії, відсортовані за ціною (від дешевих до дорогих).
// filter повертає НОВИЙ масив, тому sort (який мутує масив)
// застосовується вже до цієї копії, а не до оригінального products
export function getProductsByCategory(products, category) {
  return products
    .filter((product) => product.category === category)
    .sort((a, b) => a.price - b.price);
}

// 2.3 Повертає загальну суму цін усіх товарів, що є в наявності.
// filter залишає лише товари в наявності,
// reduce складає їхні ціни, починаючи з 0
export function getTotalPrice(products) {
  return products
    .filter((product) => product.inStock)
    .reduce((sum, product) => sum + product.price, 0);
}

// 2.4 Повертає об'єкт-підсумок по кожній категорії: кількість товарів та сумарна ціна.
// reduce проходить по всіх товарах і накопичує результат в об'єкті summary.
// Якщо категорія зустрічається вперше — створюємо для неї запис { count: 0, totalPrice: 0 }
export function getProductsSummary(products) {
  return products.reduce((summary, product) => {
    const { category, price } = product;

    if (!summary[category]) {
      summary[category] = { count: 0, totalPrice: 0 };
    }

    summary[category].count += 1;
    summary[category].totalPrice += price;

    return summary;
  }, {});
}

// ===== Демонстрація роботи функцій =====
console.log("=== Завдання 2: Методи масивів ===");
console.log("Варіант:", VARIANT);
console.log("2.1 Товари в наявності:", getAvailableProducts(products));
console.log("2.2 Електроніка за ціною:", getProductsByCategory(products, "electronics"));
console.log("2.3 Сума цін товарів у наявності:", getTotalPrice(products));
console.log("2.4 Підсумок по категоріях:", getProductsSummary(products));
