
 // Импортирую классы Book и EBook из отдельного файла books.js
import { Book, EBook } from "./books.js";

// Вывожу название проекта в консоль
console.log("Книжная полка: описания книг, электронные издания, счётчики чтения и загрузка каталога.");


// ЗАДАНИЕ 1. Работа с объектом и контекстом this

console.log("\nЗАДАНИЕ 1. Работа с объектом и this");

// Создаю объект featuredBook с информацией о книге
const featuredBook = {
  title: "Война и мир",
  author: "Лев Толстой",
  year: 1869,

  // Создаю метод getSummary(), который возвращает описание книги
  // Использую this для обращения к свойствам текущего объекта
  getSummary() {
    return `«${this.title}» – ${this.author}, ${this.year} год`;
  }
};

// Вызываю метод и вывожу описание книги в консоль
console.log(featuredBook.getSummary());

// Изменяю год издания книги
featuredBook.year = 1870;

// Повторно вызываю метод, чтобы увидеть изменённый год
console.log(featuredBook.getSummary());

// Возвращаю исходное значение года издания
featuredBook.year = 1869;

// Создаю функцию-обёртку describeBook,
// которая вызывает метод getSummary() объекта featuredBook
const describeBook = () => featuredBook.getSummary();

// Вызываю функцию describeBook и вывожу результат
console.log(describeBook());


// ЗАДАНИЕ 2. Создание классов и работа с наследованием

console.log("\nЗАДАНИЕ 2. Классы и наследование");

// Создаю массив books, который содержит экземпляры классов Book и EBook
const books = [
  new Book("Война и мир", "Лев Толстой", 1869),
  new Book("Анна Каренина", "Лев Толстой", 1877),
  new EBook("Дубровский", "Александр Пушкин", 1841, "EPUB"),
];

// Использую цикл for...of для перебора всех книг в каталоге
// Для каждой книги вызываю один и тот же метод getSummary()
for (const book of books) {
  console.log(book.getSummary());
}


// ЗАДАНИЕ 3. Сравнение книг по году издания

console.log("\nЗАДАНИЕ 3. Сравнение книг");

// Вызываю статический метод compareAge() через класс Book
// Сравниваю первую и вторую книги из массива
console.log(Book.compareAge(books[0], books[1]));

// Меняю порядок книг и сравниваю их повторно
console.log(Book.compareAge(books[1], books[0]));

// Сравниваю первую книгу саму с собой
console.log(Book.compareAge(books[0], books[0]));

// Создаю две разные книги с одинаковым годом издания
const sameYearBook = new Book("Книга первая", "Автор первый", 1900);
const sameYearEBook = new EBook("Книга вторая", "Автор второй", 1900, "PDF");

// Проверяю, что метод возвращает сообщение о совпадении годов,
// в том числе при сравнении обычной и электронной книги
console.log(Book.compareAge(sameYearBook, sameYearEBook));


// ЗАДАНИЕ 4. Создание замыкания и независимых счётчиков

console.log("\nЗАДАНИЕ 4. Замыкания и счётчики чтения");

// Создаю функцию createReadingTracker(), которая отслеживает количество прочитанных страниц
function createReadingTracker() {
  // Объявляю локальную переменную pagesRead и устанавливаю начальное значение 0
  let pagesRead = 0;

  // Возвращаю внутреннюю функцию, которая имеет доступ к переменной pagesRead
  // При каждом вызове она увеличивает значение счётчика на 1
  return function () {
    pagesRead++;
    return pagesRead;
  };
}

// Создаю два независимых счётчика для отслеживания чтения разных книг
const readFirstBook = createReadingTracker();
const readSecondBook = createReadingTracker();

// Вызываю первый счётчик несколько раз и вывожу результаты
console.log(readFirstBook());  // 1
console.log(readFirstBook());  // 2

// Вызываю второй счётчик: он начинает отсчёт независимо от первого
console.log(readSecondBook()); // 1

// Снова вызываю первый счётчик: его значение продолжает увеличиваться
console.log(readFirstBook());  // 3


// ЗАДАНИЕ 5. Асинхронная загрузка каталога книг

console.log("\nЗАДАНИЕ 5. Асинхронная загрузка каталога");

// Создаю функцию loadBooks(shouldFail), которая возвращает Promise
function loadBooks(shouldFail) {
  return new Promise((resolve, reject) => {

    // Использую setTimeout(), чтобы имитировать загрузку данных с задержкой 500 мс
    setTimeout(() => {

      // Если shouldFail равен true, отклоняю Promise с сообщением об ошибке
      if (shouldFail) {
        reject(new Error("Не удалось загрузить каталог"));
      }

      // Если shouldFail равен false, успешно возвращаю массив books
      else {
        resolve(books);
      }

    }, 500);
  });
}

// Создаю асинхронную функцию showLibrary(), которая отвечает за отображение каталога
async function showLibrary(shouldFail) {
  try {
    // Использую await, чтобы дождаться завершения загрузки каталога
    const loadedBooks = await loadBooks(shouldFail);

    // Если загрузка прошла успешно, перебираю полученные книги
    // и вывожу описание каждой из них
    for (const book of loadedBooks) {
      console.log(book.getSummary());
    }

  } catch (error) {
    // Если произошла ошибка загрузки, перехватываю её
    // и вывожу сообщение об ошибке
    console.log(error.message);

  } finally {
    // Блок finally выполняется в любом случае:
    // независимо от того, завершилась загрузка успешно или произошла ошибка
    console.log("Загрузка завершена");
  }
}

// Вызываю функцию showLibrary() с параметром false,
// чтобы проверить успешную загрузку каталога
showLibrary(false);

// Вывожу сообщения сразу после запуска асинхронной функции
// Они появятся раньше результатов загрузки, так как используется задержка 500 мс
console.log("Открываем книжную полку");
console.log("Можно продолжать другие действия");

// Для проверки обработки ошибки можно заменить false на true:
// showLibrary(true);
