// task-1.js — Деструктуризація та Spread/Rest

// 1.1 Повертає повне ім'я у форматі "Прізвище І. Б."
// Деструктуризуємо об'єкт прямо в параметрах функції.
// Для middleName задаємо значення за замовчуванням "" (порожній рядок) —
// якщо поле відсутнє в об'єкті, воно стане ""
export function getFullName({ firstName, lastName, middleName = "" }) {
  // Беремо першу букву імені та додаємо крапку
  const firstInitial = `${firstName[0]}.`;

  // Якщо middleName не порожній — додаємо ще одну літеру з крапкою
  if (middleName) {
    const middleInitial = `${middleName[0]}.`;
    return `${lastName} ${firstInitial} ${middleInitial}`;
  }

  // Якщо по-батькові немає — повертаємо без нього
  return `${lastName} ${firstInitial}`;
}

// 1.2 Об'єднує довільну кількість об'єктів в один
// Rest-параметр (...objects) збирає всі передані аргументи в один масив.
// Далі за допомогою reduce проходимо по цьому масиву і кожен об'єкт
// "розгортаємо" (spread) у накопичувач, тому пізніші об'єкти
// перезаписують властивості попередніх
export function mergeObjects(...objects) {
  return objects.reduce((merged, obj) => ({ ...merged, ...obj }), {});
}

// 1.3 Об'єднує кілька масивів та видаляє дублікати
// arrays — це масив масивів (завдяки rest-параметру).
// flat() "розплющує" його в один масив,
// а Set автоматично відкидає повторювані значення.
// spread (...) перетворює Set назад у звичайний масив
export function removeDuplicates(...arrays) {
  const combined = arrays.flat();
  return [...new Set(combined)];
}

// 1.4 Створює НОВИЙ об'єкт користувача з оновленими полями,
// не змінюючи (не мутуючи) оригінальний об'єкт user.
// Спочатку spread-имо user і updates на верхньому рівні —
// це покриває прості поля (name, age тощо).
// Окремо обробляємо вкладений об'єкт address: якщо він є
// хоча б в одному з об'єктів — об'єднуємо його властивості,
// а не просто замінюємо повністю
export function createUpdatedUser(user, updates) {
  const result = { ...user, ...updates };

  if (user.address || updates.address) {
    result.address = { ...user.address, ...updates.address };
  }

  return result;
}

// ===== Демонстрація роботи функцій =====
console.log("=== Завдання 1: Деструктуризація та Spread/Rest ===");

const user1 = {
  firstName: "Петро",
  lastName: "Іванов",
  middleName: "Сергійович",
};
console.log("1.1 (з по-батькові):", getFullName(user1)); // "Іванов П. С."

const user2 = { firstName: "Анна", lastName: "Коваль" };
console.log("1.1 (без по-батькові):", getFullName(user2)); // "Коваль А."

console.log("1.2:", mergeObjects({ a: 1 }, { b: 2 }, { a: 3, c: 4 })); // { a: 3, b: 2, c: 4 }

console.log("1.3:", removeDuplicates([1, 2, 3], [2, 3, 4], [4, 5])); // [1, 2, 3, 4, 5]

const user = { name: "John", age: 25, address: { city: "Kyiv", zip: "01001" } };
const updatedUser = createUpdatedUser(user, { age: 26, address: { zip: "02002" } });
console.log("1.4 (оновлений):", updatedUser);
console.log("1.4 (оригінал, не змінився):", user);
