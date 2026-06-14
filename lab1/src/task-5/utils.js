// utils.js — Допоміжні функції та клас для роботи з масивом книг

// Named export: повертає книги вказаного жанру
export function getBooksByGenre(books, genre) {
  return books.filter((book) => book.genre === genre);
}

// Named export: обчислює середню кількість сторінок серед усіх книг
export function getAveragePages(books) {
  if (books.length === 0) return 0;
  const total = books.reduce((sum, book) => sum + book.pages, 0);
  return total / books.length;
}

// Named export: повертає книгу з найменшим роком видання (найстарішу)
export function getOldestBook(books) {
  return books.reduce((oldest, book) => (book.year < oldest.year ? book : oldest));
}

// Default export: клас-обгортка для роботи з колекцією книг.
// В одному файлі може бути лише ОДИН default export,
// але скільки завгодно named export-ів (як вище)
export default class BookCollection {
  constructor(books) {
    // spread створює копію масиву — зміни в this.books
    // не торкнуться оригінального масиву, переданого в конструктор
    this.books = [...books];
  }

  // Повертає НОВИЙ масив книг, відсортований за роком (від старих до нових)
  getSortedByYear() {
    return [...this.books].sort((a, b) => a.year - b.year);
  }

  // Додає книгу в колекцію (мутує this.books)
  addBook(book) {
    this.books.push(book);
  }

  // Getter — дозволяє звертатись як до властивості: collection.count
  get count() {
    return this.books.length;
  }
}
