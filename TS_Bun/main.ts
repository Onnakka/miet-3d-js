// Вывожу название проекта в консоль
console.log("Типизированная афиша: подбор мероприятий, расчёт заявки и обновление данных.");

 // ============================================================
 // ЗАДАНИЕ 1. ОПИСАНИЕ ДАННЫХ АФИШИ
 // ============================================================

 // Допустимы только два значения: online и offline.
 type EventFormat = "online" | "offline";

 type EventItem = {
   // readonly запрещает изменять идентификатор после создания объекта.
   readonly id: number;

   name: string;

   price: number;

   seatsLeft: number;

   format: EventFormat;

   // Необязательное описание мероприятия.
   description?: string;
 };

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

 console.log("========================================");
 console.log("ЗАДАНИЕ 1. ОПИСАНИЕ ДАННЫХ АФИШИ");
 console.log("========================================");

 console.log("Исходная афиша:");
 console.log(events);

 // ПРОВЕРКА ОШИБОК ТИПИЗАЦИИ
 // ------------------------------------------------------------
 //
 // Следующие примеры намеренно содержат ошибки TypeScript.
 // Чтобы увидеть сообщения редактора, временно раскомментируйте
 // каждый пример ПО ОТДЕЛЬНОСТИ.
 //
 // После проверки снова закомментируйте их,
 // чтобы программа запускалась без ошибок.
 //
 // 1. Ошибка: вместо числовой цены передана строка.
 //
 // const wrongPrice: EventItem = {
 //   id: 4,
 //   name: "Тестовое мероприятие",
 //   price: "300",
 //   seatsLeft: 5,
 //   format: "offline",
 // };
 //
 // 2. Ошибка: формат "onlien" отсутствует в EventFormat.
 //
 // const wrongFormat: EventItem = {
 //   id: 5,
 //   name: "Тестовое мероприятие",
 //   price: 300,
 //   seatsLeft: 5,
 //   format: "onlien",
 // };
 //
 // 3. Ошибка: отсутствует обязательное поле seatsLeft.
 //
 // const missingField: EventItem = {
 //   id: 6,
 //   name: "Тестовое мероприятие",
 //   price: 300,
 //   format: "offline",
 // };
 //
 // 4. Ошибка: readonly запрещает изменять id.
 //
 // const firstEventForCheck = events.find((item) => item.id === 1);
 //
 // if (firstEventForCheck) {
 //   firstEventForCheck.id = 10;
 // }

 // ============================================================
 // ЗАДАНИЕ 2. ПОДБОР ДОСТУПНЫХ МЕРОПРИЯТИЙ
 // ============================================================

 // filter() возвращает новый массив и не изменяет исходный.
 function getAvailableEvents(
   items: readonly EventItem[],
   maxPrice: number,
 ): EventItem[] {
   return items.filter(
     (item) => item.price <= maxPrice && item.seatsLeft > 0,
   );
 }

 function formatEvent(item: EventItem): string {
   const priceText =
     item.price === 0 ? "бесплатно" : `${item.price} ₽`;

   const formatText =
     item.format === "online" ? "онлайн" : "очно";

   const descriptionText =
     item.description ?? "Описание появится позже";

   return `${item.name} — ${priceText}, формат: ${formatText}. ${descriptionText}`;
 }

 console.log("\n========================================");
 console.log("ЗАДАНИЕ 2. ПОДБОР ДОСТУПНЫХ МЕРОПРИЯТИЙ");
 console.log("========================================");

 console.log("\nПроверка 1. Бюджет: 300 рублей");
 console.log("Ожидаемый результат: лекция и кинопоказ.");

 const available300 = getAvailableEvents(events, 300);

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

 // ============================================================
 // ЗАДАНИЕ 3. ОФОРМЛЕНИЕ БРОНИРОВАНИЯ
 // ============================================================

 type BookingRequest = {
   eventId: number;
   ticketCount: number;
   customerName: string;
 };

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

 // Исходный массив мероприятий не изменяется.
 function bookEvent(
   items: readonly EventItem[],
   request: BookingRequest,
 ): BookingResult {
   if (
     !Number.isInteger(request.ticketCount) ||
     request.ticketCount <= 0
   ) {
     return {
       ok: false,
       reason: "Укажите положительное целое количество билетов",
     };
   }

   const event = items.find(
     (item) => item.id === request.eventId,
   );

   if (!event) {
     return {
       ok: false,
       reason: "Мероприятие не найдено",
     };
   }

   if (event.seatsLeft < request.ticketCount) {
     return {
       ok: false,
       reason: "Недостаточно свободных мест",
     };
   }

   const total = event.price * request.ticketCount;

   return {
     ok: true,
     eventName: event.name,
     customerName: request.customerName,
     ticketCount: request.ticketCount,
     total,
   };
 }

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

 console.log("\n========================================");
 console.log("ЗАДАНИЕ 3. ОФОРМЛЕНИЕ БРОНИРОВАНИЯ");
 console.log("========================================");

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

 testBooking(
   "Проверка 1. Кинопоказ, 3 билета",
   "Недостаточно свободных мест",
   {
     eventId: 2,
     ticketCount: 3,
     customerName: "Мария",
   },
 );

 testBooking(
   "Проверка 2. Лекция, 2 билета",
   "Успех, общая стоимость 0 ₽",
   {
     eventId: 1,
     ticketCount: 2,
     customerName: "Иван",
   },
 );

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

 // ============================================================
 // ЗАДАНИЕ 4. КАРТОЧКА И ИЗМЕНЕНИЕ ЦЕНЫ
 // ============================================================

 type EventPreview = Pick<EventItem, "id" | "name" | "price">;

 function makePreview(item: EventItem): EventPreview {
   return {
     id: item.id,
     name: item.name,
     price: item.price,
   };
 }

 // Partial делает свойства необязательными.
 type EventChanges = Partial<Pick<EventItem, "name" | "price">>;

 function updateEvent(
   item: EventItem,
   changes: EventChanges,
 ): EventItem {
   return {
     ...item,

     name: changes.name ?? item.name,

     // Оператор ?? позволяет корректно установить цену 0.
     // В отличие от ||, он не воспринимает 0 как отсутствие значения.
     price: changes.price ?? item.price,
   };
 }

 console.log("\n========================================");
 console.log("ЗАДАНИЕ 4. КАРТОЧКА И ИЗМЕНЕНИЕ ЦЕНЫ");
 console.log("========================================");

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
 // ------------------------------------------------------------
 //
 // Попробуйте временно раскомментировать следующий пример.
 //
 // Редактор должен показать ошибку, потому что id отсутствует
 // в типе EventChanges. Разрешено изменять только name и price.
 //
 // const invalidChanges = updateEvent(events[1], { id: 99 });
 //
 // После проверки снова закомментируйте эту строку.

 // ============================================================
 // ЗАДАНИЕ 5. ПРОВЕРКА НЕИЗВЕСТНОГО ЗНАЧЕНИЯ
 // ============================================================

 // unknown означает, что заранее неизвестно,
 // какое именно значение поступит в функцию.
 function readTicketCount(value: unknown): number | undefined {
   if (typeof value !== "number") {
     return undefined;
   }

   if (!Number.isInteger(value) || value <= 0) {
     return undefined;
   }

   return value;
 }

 console.log("\n========================================");
 console.log("ЗАДАНИЕ 5. ПРОВЕРКА НЕИЗВЕСТНОГО ЗНАЧЕНИЯ");
 console.log("========================================");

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

 // Здесь используется for...of — цикл перебирает
 // элементы массива по очереди.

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

 console.log("\n========================================");
 console.log("ВСЕ ПЯТЬ ЗАДАНИЙ ВЫПОЛНЕНЫ");
 console.log("========================================");

 console.log("Исходная афиша после всех проверок:");
 console.log(events);
