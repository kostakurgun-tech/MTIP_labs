// index.js — головний файл завдання 5
// Демонструє, як один модуль може імпортувати named та default export-и з іншого

// Named import — імпортуємо точно ті імена, що експортовані з data.js
import { LIBRARY_NAME, books } from "./data.js";

// Default import (BookCollection, без фігурних дужок) +
// named import з перейменуванням через "as":
// getOldestBook імпортується, але всередині цього файлу називається findOldestBook
import BookCollection, {
  getBooksByGenre,
  getAveragePages,
  getOldestBook as findOldestBook,
} from "./utils.js";

console.log("=== Завдання 5: Модулі ===");
console.log("Бібліотека:", LIBRARY_NAME);
console.log("Всього книг:", books.length);

console.log("Книги жанру 'технічна':", getBooksByGenre(books, "технічна"));
console.log("Середня кількість сторінок:", getAveragePages(books));
console.log("Найстаріша книга:", findOldestBook(books));

// Створюємо колекцію на основі імпортованого масиву books
const collection = new BookCollection(books);
console.log("Книги, відсортовані за роком:", collection.getSortedByYear());

// Додаємо нову книгу і перевіряємо, що count збільшився
collection.addBook({
  title: "Атомні звички",
  author: "James Clear",
  year: 2018,
  pages: 320,
  genre: "саморозвиток",
});
console.log("Кількість книг після додавання:", collection.count);
