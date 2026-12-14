console.log(
    "Типизированная афиша: подбор мероприятий, расчёт заявки и обновление данных.",
);

// ЗАДАНИЕ 1. ОПИСАНИЕ ДАННЫХ АФИШИ
// Задаю типы, чтобы TypeScript проверял структуру каждого мероприятия и не допускал случайных значений.

// Ограничиваю формат мероприятия двумя значениями: online и offline.
type EventFormat = "online" | "offline";

// Описываю структуру мероприятия и перечисляю его обязательные и необязательные поля.
type EventItem = {
    // Запрещаю изменять идентификатор после создания объекта с помощью readonly.
    readonly id: number;

    name: string;

    price: number;

    seatsLeft: number;

    format: EventFormat;

    // Делаю описание необязательным с помощью знака вопроса.
    description?: string;
};

// Создаю массив events с исходными данными афиши.
// Проверяю, чтобы каждый элемент массива соответствовал типу EventItem.
const events: EventItem[] = [
    {
        id: 1,
        name: "Лекция о дизайне",
        price: 0,
        seatsLeft: 12,
        format: "offline",
        description: "Разбираем интерфейсы знакомых сервисов",
    },
    {
        id: 2,
        name: "Кинопоказ во дворе",
        price: 300,
        seatsLeft: 2,
        format: "offline",
    },
    {
        id: 3,
        name: "Онлайн-встреча с иллюстратором",
        price: 500,
        seatsLeft: 0,
        format: "online",
    },
];

console.log("\nЗАДАНИЕ 1. ОПИСАНИЕ ДАННЫХ АФИШИ");

console.log("Исходная афиша:");
console.log(events);

// ПРОВЕРКА ОШИБОК ТИПИЗАЦИИ

// Демонстрирую примеры, в которых TypeScript должен обнаружить ошибки.
// Для проверки раскомментирую каждый пример по отдельности.

// Проверяю, что цена должна быть числом, а не строкой.

// const wrongPrice: EventItem = {
//   id: 4,
//   name: "Тестовое мероприятие",
//   price: "300",
//   seatsLeft: 5,
//   format: "offline",
// };

// Проверяю, что формат мероприятия должен входить в EventFormat.

// const wrongFormat: EventItem = {
//   id: 5,
//   name: "Тестовое мероприятие",
//   price: 300,
//   seatsLeft: 5,
//   format: "onlien",
// };

// Проверяю, что при создании мероприятия указываю все обязательные поля.

// const missingField: EventItem = {
//   id: 6,
//   name: "Тестовое мероприятие",
//   price: 300,
//   format: "offline",
// };

// Проверяю, что не могу изменить поле id, потому что оно объявлено как readonly.

// const firstEventForCheck = events.find((item) => item.id === 1);

// if (firstEventForCheck) {
//   firstEventForCheck.id = 10;
// }

// ЗАДАНИЕ 2. ПОДБОР ДОСТУПНЫХ МЕРОПРИЯТИЙ

// Отбираю с помощью filter() мероприятия, которые подходят по двум условиям: цена не превышает мой бюджет, а количество свободных мест больше нуля.
// Получаю новый массив, не изменяя исходную афишу.
function getAvailableEvents(
    items: readonly EventItem[],
    maxPrice: number,
): EventItem[] {
    return items.filter((item) => item.price <= maxPrice && item.seatsLeft > 0);
}

// Форматирую информацию о мероприятии в удобную для чтения строку.
function formatEvent(item: EventItem): string {
    const priceText = item.price === 0 ? "бесплатно" : `${item.price} ₽`;

    const formatText = item.format === "online" ? "онлайн" : "очно";

    const descriptionText = item.description ?? "Описание появится позже";

    return `${item.name} — ${priceText}, формат: ${formatText}. ${descriptionText}`;
}

console.log("\nЗАДАНИЕ 2. ПОДБОР ДОСТУПНЫХ МЕРОПРИЯТИЙ");

console.log("\nПроверка 1. Бюджет: 300 рублей");
console.log("Ожидаемый результат: лекция и кинопоказ.");

const available300 = getAvailableEvents(events, 300);

// Преобразую каждый объект мероприятия в текстовую строку с помощью map().
const formatted300 = available300.map(formatEvent);

formatted300.forEach((description) => {
    console.log(description);
});

console.log("\nПроверка 2. Бюджет: 0 рублей");
console.log("Ожидаемый результат: только бесплатная лекция.");

const available0 = getAvailableEvents(events, 0);
const formatted0 = available0.map(formatEvent);

formatted0.forEach((description) => {
    console.log(description);
});

console.log("\nПроверка 3. Бюджет: 1000 рублей");
console.log("Ожидаемый результат: лекция и кинопоказ.");

const available1000 = getAvailableEvents(events, 1000);
const formatted1000 = available1000.map(formatEvent);

formatted1000.forEach((description) => {
    console.log(description);
});

console.log("\nПроверка 4. Пустой массив");
console.log("Ожидаемый результат: []");

const emptyResult = getAvailableEvents([], 1000);
const formattedEmpty = emptyResult.map(formatEvent);

console.log(formattedEmpty);

// ЗАДАНИЕ 3. ОФОРМЛЕНИЕ БРОНИРОВАНИЯ

type BookingRequest = {
    eventId: number;
    ticketCount: number;
    customerName: string;
};

// Описываю два возможных результата бронирования: успешный (ok: true) и неуспешный (ok: false).
// Использую поле ok, чтобы TypeScript определял доступные свойства результата.
type BookingResult =
    | {
          ok: true;
          eventName: string;
          customerName: string;
          ticketCount: number;
          total: number;
      }
    | {
          ok: false;
          reason: string;
      };

// Не изменяю исходный массив мероприятий во время бронирования.
function bookEvent(
    items: readonly EventItem[],
    request: BookingRequest,
): BookingResult {
    if (!Number.isInteger(request.ticketCount) || request.ticketCount <= 0) {
        return {
            ok: false,
            reason: "Укажите положительное целое количество билетов",
        };
    }

    const event = items.find((item) => item.id === request.eventId);

    if (!event) {
        return {
            ok: false,
            reason: "Мероприятие не найдено",
        };
    }

    // Проверяю, что количество билетов не превышает число свободных мест.
    if (event.seatsLeft < request.ticketCount) {
        return {
            ok: false,
            reason: "Недостаточно свободных мест",
        };
    }

    // Рассчитываю общую стоимость заказа, если все проверки пройдены.
    const total = event.price * request.ticketCount;

    return {
        ok: true,
        eventName: event.name,
        customerName: request.customerName,
        ticketCount: request.ticketCount,
        total,
    };
}

// Форматирую успешный и неуспешный результаты бронирования.
function formatBooking(result: BookingResult): string {
    if (result.ok) {
        return (
            `Бронирование успешно!\n` +
            `Покупатель: ${result.customerName}\n` +
            `Мероприятие: ${result.eventName}\n` +
            `Количество билетов: ${result.ticketCount}\n` +
            `Общая стоимость: ${result.total} ₽`
        );
    }

    return `Бронирование не выполнено. Причина: ${result.reason}`;
}

function testBooking(
    testName: string,
    prediction: string,
    request: BookingRequest,
): void {
    console.log(`\n${testName}`);
    console.log(`Ожидаемый результат: ${prediction}`);
    console.log("Входные данные:", request);

    const result = bookEvent(events, request);

    console.log("Фактический результат:");
    console.log(formatBooking(result));
}

console.log("\nЗАДАНИЕ 3. ОФОРМЛЕНИЕ БРОНИРОВАНИЯ");

console.log("\nОсновной пример из задания");
console.log("Ожидаемый результат: успех, стоимость 600 ₽.");

const booking = bookEvent(events, {
    eventId: 2,
    ticketCount: 2,
    customerName: "Анна",
});

console.log("Входные данные: мероприятие №2, 2 билета, Анна");
console.log("Фактический результат:");
console.log(formatBooking(booking));

testBooking("Проверка 1. Кинопоказ, 3 билета", "Недостаточно свободных мест", {
    eventId: 2,
    ticketCount: 3,
    customerName: "Мария",
});

testBooking("Проверка 2. Лекция, 2 билета", "Успех, общая стоимость 0 ₽", {
    eventId: 1,
    ticketCount: 2,
    customerName: "Иван",
});

testBooking(
    "Проверка 3. Онлайн-встреча, 1 билет",
    "Недостаточно свободных мест",
    {
        eventId: 3,
        ticketCount: 1,
        customerName: "Ольга",
    },
);

testBooking(
    "Проверка 4. Несуществующее мероприятие",
    "Мероприятие не найдено",
    {
        eventId: 99,
        ticketCount: 1,
        customerName: "Пётр",
    },
);

testBooking(
    "Проверка 5. Нулевое количество билетов",
    "Укажите положительное целое количество билетов",
    {
        eventId: 2,
        ticketCount: 0,
        customerName: "Анна",
    },
);

testBooking(
    "Проверка 6. Отрицательное количество билетов",
    "Укажите положительное целое количество билетов",
    {
        eventId: 2,
        ticketCount: -1,
        customerName: "Анна",
    },
);

testBooking(
    "Проверка 7. Дробное количество билетов",
    "Укажите положительное целое количество билетов",
    {
        eventId: 2,
        ticketCount: 1.5,
        customerName: "Анна",
    },
);

// ЗАДАНИЕ 4. КАРТОЧКА И ИЗМЕНЕНИЕ ЦЕНЫ

// Выбираю с помощью Pick только те поля EventItem, которые нужны для краткой карточки.
type EventPreview = Pick<EventItem, "id" | "name" | "price">;

function makePreview(item: EventItem): EventPreview {
    return {
        id: item.id,
        name: item.name,
        price: item.price,
    };
}

// Делаю выбранные свойства необязательными с помощью Partial.
// Разрешаю передавать в EventChanges только название, только цену, оба поля или пустой объект. Не разрешаю изменять через этот тип поля id и seatsLeft.
type EventChanges = Partial<Pick<EventItem, "name" | "price">>;

function updateEvent(item: EventItem, changes: EventChanges): EventItem {
    return {
        ...item,

        name: changes.name ?? item.name,

        // Сохраняю возможность установить цену 0 с помощью оператора ??.
        // В отличие от ||, оператор ?? не воспринимает 0 как отсутствие значения.
        price: changes.price ?? item.price,
    };
}

console.log("\nЗАДАНИЕ 4. КАРТОЧКА И ИЗМЕНЕНИЕ ЦЕНЫ");

const screening = events.find((item) => item.id === 2);

if (screening) {
    console.log("\nПроверка 1. Создание карточки мероприятия");
    console.log("Ожидаемый результат: id, name и price.");

    const preview = makePreview(screening);

    console.log("Карточка мероприятия:");
    console.log(preview);

    console.log("\nПроверка 2. Изменение только названия");
    console.log("Ожидаемый результат: новое название, цена 300 ₽.");

    const renamedEvent = updateEvent(screening, {
        name: "Кинопоказ под открытым небом",
    });

    console.log("Новый объект:");
    console.log(renamedEvent);

    console.log("Исходный объект:");
    console.log(screening);

    console.log("\nПроверка 3. Изменение цены на 0");
    console.log("Ожидаемый результат: новая цена 0 ₽, исходная 300 ₽.");

    const freeEvent = updateEvent(screening, {
        price: 0,
    });

    console.log("Новый объект с бесплатным участием:");
    console.log(freeEvent);

    console.log("Исходный объект:");
    console.log(screening);

    console.log("\nПроверка 4. Пустое изменение");
    console.log("Ожидаемый результат: все значения сохраняются.");

    const unchangedEvent = updateEvent(screening, {});

    console.log("Новый объект:");
    console.log(unchangedEvent);

    console.log("Исходный объект:");
    console.log(screening);
}

// ПРОВЕРКА ОШИБКИ ТИПИЗАЦИИ ДЛЯ EventChanges

// Раскомментируйте следующий пример.

// Проверяю, что TypeScript не разрешает изменить id: в EventChanges доступны только name и price.

// const eventForCheck = events.find((item) => item.id === 2);

// if (eventForCheck) {
    // const invalidChanges = updateEvent(eventForCheck, { id: 99 });
//}

// После проверки снова закомментируйте эту строку.

// ЗАДАНИЕ 5. ПРОВЕРКА НЕИЗВЕСТНОГО ЗНАЧЕНИЯ

// Принимаю значение неизвестного типа и сначала проверяю его.
// Использую unknown, потому что заранее не знаю, какое значение поступит в функцию.
function readTicketCount(value: unknown): number | undefined {
    // Проверяю тип значения: строка "2" не является числом 2.
    if (typeof value !== "number") {
        return undefined;
    }

    // Проверяю, что число целое и больше нуля.
    if (!Number.isInteger(value) || value <= 0) {
        return undefined;
    }

    return value;
}

console.log("\nЗАДАНИЕ 5. ПРОВЕРКА НЕИЗВЕСТНОГО ЗНАЧЕНИЯ");

const unknownValues: unknown[] = [
    2,
    "2",
    0,
    -1,
    1.5,
    null,
    undefined,
    true,
    NaN,
    Infinity,
];

// Перебираю элементы массива с помощью цикла for...of — по одному за каждую итерацию.

console.log("\nПроверка разных входных значений");
console.log("Ожидаемый результат: только число 2 будет принято.");

for (const value of unknownValues) {
    const result = readTicketCount(value);

    console.log(
        `Входное значение: ${String(value)} | ` +
            `Тип: ${typeof value} | ` +
            `Результат: ${String(result)}`,
    );
}

const externalTicketCount: unknown = 2;

console.log("\nПроверка количества билетов из внешнего источника");
console.log("Входное значение:", externalTicketCount);

// Проверяю значение из внешнего источника и только после успешной проверки использую его как количество билетов в типизированной заявке.
const validatedTicketCount = readTicketCount(externalTicketCount);

if (validatedTicketCount === undefined) {
    console.log("Ошибка ввода: укажите положительное целое число билетов.");
} else {
    const externalBookingRequest: BookingRequest = {
        eventId: 2,
        ticketCount: validatedTicketCount,
        customerName: "Анна",
    };

    console.log("Количество билетов прошло проверку.");
    console.log("Созданная заявка:", externalBookingRequest);

    const externalBooking = bookEvent(events, externalBookingRequest);

    console.log("Результат бронирования:");
    console.log(formatBooking(externalBooking));
}

console.log("\nДополнительная проверка строки");
console.log('Ожидаемый результат: "2" будет отклонено.');

const stringTicketCount = readTicketCount("2");

console.log("Входное значение: строка 2");
console.log("Результат:", stringTicketCount);

console.log("\nВСЕ ПЯТЬ ЗАДАНИЙ ВЫПОЛНЕНЫ");

console.log("Исходная афиша после всех проверок:");
console.log(events);
