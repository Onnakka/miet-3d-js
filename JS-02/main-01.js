console.log("Подборка мероприятий: бесплатные события, поиск по категории и обновление афиши.");

// Исходные данные
const events = [
  { name: "Кинопоказ во дворе", price: 0, category: "Кино" },
  { name: "Джазовый вечер", price: 700, category: "Музыка" },
  { name: "Лекция о дизайне", price: 0, category: "Образование" },
  { name: "Акустический концерт", price: 400, category: "Музыка" },
];


// ЗАДАНИЕ 1. Показать афишу
console.log("Задание 1. Афиша");

// Перебираю все мероприятия с помощью for...of
for (const event of events) {
  // Проверяю, является ли мероприятие бесплатным
  if (event.price === 0) {
    console.log(`${event.name} – бесплатно`);
  } else {
    // Если мероприятие платное, вывожу его цену
    console.log(`${event.name} – ${event.price} ₽`);
  }
}


// ЗАДАНИЕ 2. Отобрать бесплатные мероприятия
console.log("Задание 2. Бесплатные мероприятия");

// Метод filter() создаёт новый массив с бесплатными мероприятия
const freeEvents = events.filter((event) => event.price === 0);

console.log(freeEvents);

// Проверяю, что будет, если все мероприятия станут платными

// Сохраняю исходные цены, чтобы потом их восстановить
const savedPrices = events.map((event) => event.price);

// Временно увеличиваю цену каждого мероприятия на 1
for (const event of events) {
  event.price = event.price + 1;
}

// Повторно использую filter()
// Получаю пустой массив
const emptyFreeEvents = events.filter((event) => event.price === 0);

console.log("Если все цены положительные:");
console.log(emptyFreeEvents);

// Возвращаю мероприятиям первоначальные цены
for (let i = 0; i < events.length; i++) {
  events[i].price = savedPrices[i];
}


// ЗАДАНИЕ 3. Найти мероприятие по категории
console.log("Задание 3. Поиск по категории");

// Указываю категорию, по которой будем искать мероприятие
const selectedCategory = "Музыка";

// Метод find() находит первый элемент, который соответствует указанному условию
const selectedEvent = events.find(
  (event) => event.category === selectedCategory
);

// Проверяю, найдено ли мероприятие
if (selectedEvent) {
  console.log(selectedEvent.name);
} else {
  console.log("В этой категории пока нет мероприятий");
}

// Дополнительно проверяю категорию, в которой нет мероприятий
const missingCategory = "Спорт";

const missingEvent = events.find(
  (event) => event.category === missingCategory
);

// Если мероприятие не найдено, вывожу сообщение
if (missingEvent) {
  console.log(missingEvent.name);
} else {
  console.log("В этой категории пока нет мероприятий");
}


// ЗАДАНИЕ 4. Получить список названий
console.log("Задание 4. Список названий");

// Метод map() создаёт новый массив, преобразуя каждый объект в строку с названием мероприятия
const eventNames = events.map((event) => event.name);

console.log(eventNames);


// ЗАДАНИЕ 5. Обновить афишу
console.log("Задание 5. Обновление афиши");

// Метод push() добавляет новое мероприятие в конец массива
events.push({
  name: "Бесплатный кинопоказ под открытым небом",
  price: 0,
  category: "Кино",
});

// Вывожу новое количество мероприятий
console.log("Новая длина афиши:", events.length);

// Повторно использую filter(), чтобы получить обновлённую подборку
const updatedFreeEvents = events.filter(
  (event) => event.price === 0
);

console.log("Новая подборка бесплатных мероприятий:");
console.log(updatedFreeEvents);

// Вывожу старую подборку для сравнения
console.log("Старая подборка бесплатных мероприятий:");
console.log(freeEvents);

// Сравниваю количество элементов в двух массивах
console.log("В новой подборке:", updatedFreeEvents.length);
console.log("В старой подборке:", freeEvents.length);

// Важно: freeEvents не обновился автоматически,
// потому что filter() создаёт отдельный новый массив.
// Чтобы получить актуальные данные, нужно снова вызвать filter().

// Дополнительно! Вывожу обновлённую афишу на страницу

const resultElement = document.querySelector("#result");

// Получаю названия всех актуальных мероприятий
const currentNames = events.map((event) => event.name);

// Вывожу названия с переносом каждой строки
resultElement.textContent = currentNames.join("\n");