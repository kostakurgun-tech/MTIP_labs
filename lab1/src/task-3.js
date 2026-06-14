// task-3.js — Класи та наслідування

// Базовий клас для будь-якого елемента медіа-бібліотеки (книга, фільм тощо)
class MediaItem {
  // Статичне приватне поле — спільне для ВСІХ екземплярів класу.
  // Використовується як лічильник для автоматичної генерації id
  static #nextId = 1;

  // Приватне поле екземпляра — доступне тільки всередині класу,
  // ззовні до нього напряму звернутись неможливо (item.#id викличе помилку)
  #id;

  constructor(title, year) {
    // Беремо поточне значення лічильника як id і одразу збільшуємо його на 1
    this.#id = MediaItem.#nextId++;
    this.title = title;
    this.year = year;
  }

  // Getter дозволяє читати приватне поле #id як звичайну властивість: item.id
  get id() {
    return this.#id;
  }

  // Getter обчислює "вік" елемента на момент виклику
  get age() {
    return new Date().getFullYear() - this.year;
  }

  getInfo() {
    return `[${this.id}] ${this.title} (${this.year})`;
  }

  // Статичний метод викликається на самому класі (MediaItem.compare),
  // а не на екземплярі. Зручно передавати його напряму в sort()
  static compare(a, b) {
    return a.year - b.year;
  }
}

// Книга — успадковує MediaItem та додає власні поля
class Book extends MediaItem {
  constructor(title, year, author, pages) {
    // super() обов'язково викликається першим — він запускає
    // конструктор батьківського класу (MediaItem) і генерує #id
    super(title, year);
    this.author = author;
    this.pages = pages;
  }

  // Перевизначаємо (override) getInfo для власного формату виводу
  getInfo() {
    return `[${this.id}] ${this.title} — ${this.author} (${this.year}, стор. ${this.pages})`;
  }
}

// Фільм — теж успадковує MediaItem, але з іншими додатковими полями
class Movie extends MediaItem {
  constructor(title, year, director, duration) {
    super(title, year);
    this.director = director;
    this.duration = duration;
  }

  getInfo() {
    return `[${this.id}] ${this.title} — ${this.director} (${this.year}, ${this.duration} хв)`;
  }
}

// ===== Демонстрація роботи класів =====
console.log("=== Завдання 3: Класи ===");

const book1 = new Book("Кобзар", 1840, "Тарас Шевченко", 280);
const book2 = new Book("Clean Code", 2008, "Robert Martin", 464);
const movie1 = new Movie("Тіні забутих предків", 1965, "Сергій Параджанов", 97);

console.log(book1.getInfo());
console.log(movie1.getInfo());
console.log("Вік книги 'Кобзар':", book1.age, "років");

const items = [book1, book2, movie1];

// [...items] створює КОПІЮ масиву, щоб sort (який мутує масив)
// не змінив порядок елементів в оригінальному items
const sorted = [...items].sort(MediaItem.compare);

console.log(
  "Відсортовано за роком видання:",
  sorted.map((i) => i.getInfo()),
);
