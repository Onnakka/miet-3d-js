
 // ЗАДАНИЕ 2. Создание классов Book и EBook

// Создаю класс Book для обычных книг
export class Book {
  // Создаю конструктор, который принимает название, автора и год издания
  constructor(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
  }

  // Создаю метод getSummary(), который возвращает описание книги
  getSummary() {
    return `«${this.title}» – ${this.author}, ${this.year} год`;
  }

  // ЗАДАНИЕ 3. Создание статического метода compareAge()

  // Создаю статический метод для сравнения двух книг по году издания
  // Статический метод вызывается через класс Book, а не через его экземпляр
  static compareAge(first, second) {
    // Если первая книга издана раньше второй, возвращаю соответствующее сообщение
    if (first.year < second.year) {
      return `«${first.title}» издана раньше`;
    }

    // Если вторая книга издана раньше первой, возвращаю другое сообщение
    else if (first.year > second.year) {
      return `«${second.title}» издана раньше`;
    }

    // Если годы издания совпадают, сообщаю об этом
    else {
      return "Книги изданы в одном году";
    }
  }
}

// Создаю класс EBook, который наследуется от класса Book
export class EBook extends Book {
  // Добавляю в конструктор дополнительное свойство format
  constructor(title, author, year, format) {
    // Вызываю конструктор родительского класса Book
    super(title, author, year);

    // Сохраняю формат электронной книги
    this.format = format;
  }

  // Переопределяю метод getSummary() для электронных книг
  getSummary() {
    // Использую описание из родительского класса и добавляю формат файла
    return `${super.getSummary()}, формат ${this.format}`;
  }
}
