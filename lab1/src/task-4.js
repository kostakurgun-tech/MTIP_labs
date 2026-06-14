// task-4.js — async/await та Promises

// 4.1 Повертає Promise, який виконується (resolve) через ms мілісекунд.
// setTimeout викликає resolve() без аргументів після затримки —
// тобто Promise просто "чекає" і нічого не повертає
export function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 4.2 Симулює мережевий запит з випадковою затримкою (200-500мс).
// - якщо URL не починається з "https" — Promise відхиляється (reject) з помилкою
// - якщо починається з "https" — з імовірністю 70% Promise виконується (resolve),
//   а з імовірністю 30% відхиляється з помилкою "Server error: 500"
//   (так ми імітуємо "нестабільний" сервер)
export function simulateFetch(url) {
  return new Promise((resolve, reject) => {
    const ms = Math.floor(Math.random() * 300) + 200; // випадкове число від 200 до 500

    setTimeout(() => {
      if (!url.startsWith("https")) {
        reject(new Error(`Invalid URL: ${url}`));
        return;
      }

      const isSuccess = Math.random() < 0.7; // 70% шансів на успіх

      if (isSuccess) {
        resolve({ url, status: 200, data: "OK" });
      } else {
        reject(new Error("Server error: 500"));
      }
    }, ms);
  });
}

// 4.3 Робить запит через simulateFetch і повторює спробу при помилці.
// async-функція дозволяє використовувати await замість .then()/.catch()
export async function fetchWithRetry(url, attempts) {
  let lastError;

  for (let attempt = 1; attempt <= attempts; attempt++) {
    console.log(`Спроба ${attempt} з ${attempts}...`);

    try {
      // await "розгортає" Promise: чекаємо результат і отримуємо
      // його значення напряму, без .then()
      return await simulateFetch(url);
    } catch (error) {
      lastError = error;
      console.log(`  -> помилка: ${error.message}`);

      // Чекаємо 500мс перед наступною спробою (окрім останньої)
      if (attempt < attempts) {
        await delay(500);
      }
    }
  }

  // Якщо цикл завершився без return — усі спроби невдалі,
  // кидаємо останню отриману помилку
  throw lastError;
}

// 4.4 Завантажує кілька URL ПАРАЛЕЛЬНО за допомогою Promise.allSettled.
// На відміну від Promise.all, allSettled чекає завершення ВСІХ промісів,
// навіть якщо деякі з них завершились помилкою
export async function fetchMultiple(urls) {
  const results = await Promise.allSettled(urls.map((url) => simulateFetch(url)));

  const successful = [];
  const failed = [];

  // Кожен результат має поле status: "fulfilled" або "rejected"
  results.forEach((result) => {
    if (result.status === "fulfilled") {
      successful.push(result.value);
    } else {
      failed.push(result.reason.message);
    }
  });

  return { successful, failed };
}

// ===== Демонстрація роботи функцій =====
async function main() {
  console.log("=== Завдання 4: async/await ===");

  // 4.1 — перевіряємо, що delay реально чекає ~1000мс
  console.time("delay");
  await delay(1000);
  console.timeEnd("delay");

  // 4.2 — одиничний запит
  try {
    const result = await simulateFetch("https://jsonplaceholder.typicode.com/posts");
    console.log("Успіх:", result);
  } catch (error) {
    console.error("Помилка:", error.message);
  }

  // 4.3 — запит із повторними спробами при нестабільному "сервері"
  try {
    const result = await fetchWithRetry("https://jsonplaceholder.typicode.com/posts", 5);
    console.log("fetchWithRetry результат:", result);
  } catch (error) {
    console.error("Всі спроби невдалі:", error.message);
  }

  // 4.4 — паралельне завантаження декількох URL
  const results = await fetchMultiple([
    "https://jsonplaceholder.typicode.com/posts",
    "http://invalid-url",
    "https://jsonplaceholder.typicode.com/users",
  ]);
  console.log("Результати:", results);
}

main();
