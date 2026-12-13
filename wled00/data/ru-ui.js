/* Russian labels for the WLED browser interface. API strings and IDs stay unchanged. */
(() => {
  'use strict';
  const key = 'wled.ui.language';
  const dict = Object.fromEntries(`
Loading WLED UI...|Загрузка WLED…
Sorry, WLED UI needs JavaScript!|Для работы WLED нужен JavaScript!
Power|Питание
Timer|Таймер
Sync|Синхр.
Peek|Просмотр
Info|Инфо
Nodes|Устройства
Config|Настройки
PC Mode|Режим ПК
Brightness|Яркость
Colors|Цвета
Effects|Эффекты
Living Tree|Живая ёлочка
Winter Forest|Зимний лес
Frost Window|Морозное окно
Christmas Bauble|Новогодний шар
Snow|Снег
Ornaments|Игрушки
Tree style|Вариант ёлочки
Garland brightness|Яркость гирлянды
Effect|Эффект
Effect mode|Режим эффекта
Text font|Шрифт текста
Automatic|Авто
Compact 5×8|Компактный 5×8
Large 6×10|Крупный 6×10
Narrow|Узкий
Bold 7×10|Жирный 7×10
Text background|Фон текста
Classic background|Как раньше (цвет 2)
No background|Без фона
Solid background|Однотонный фон
Background gradient|Градиент фона
Aurora background|Северное сияние
Wave background|Волны
Nebula background|Туманность
Background color 1|Цвет фона 1
Background color 2|Цвет фона 2
Background brightness|Яркость фона
Custom Font|Свой шрифт
Font size|Размер шрифта
Segments|Сегменты
Presets|Пресеты
Palettes|Палитры
Palette|Палитра
Color palette|Палитра цветов
Reset segments|Сбросить сегменты
Transition:|Переход:
Fade|Плавный
Fairy Dust|Волшебная пыль
Swipe right|Сдвиг вправо
Swipe left|Сдвиг влево
Push right|Вытеснение вправо
Push left|Вытеснение влево
Outside-in|От краёв к центру
Inside-out|От центра к краям
Swipe up|Сдвиг вверх
Swipe down|Сдвиг вниз
Push up|Вытеснение вверх
Push down|Вытеснение вниз
Open H|Раскрытие по горизонтали
Open V|Раскрытие по вертикали
Circular Out|Круг наружу
Circular In|Круг внутрь
Files|Файлы
Loading...|Загрузка…
Loading settings...|Загрузка настроек…
Refresh|Обновить
Instance List|Список устройств
WLED instances|Устройства WLED
Reboot WLED|Перезапустить WLED
Update WLED|Обновить WLED
WLED community|Сообщество WLED
Override once|Переопределить один раз
Override until reboot|Переопределить до перезапуска
Hue|Оттенок
Saturation|Насыщенность
Value/Brightness|Яркость
Kelvin/Temperature|Цветовая температура
Red channel|Красный канал
Green channel|Зелёный канал
Blue channel|Синий канал
White channel|Белый канал
White balance|Баланс белого
Speed|Скорость
Intensity|Интенсивность
Search|Поиск
Search...|Поиск…
Back|Назад
Save|Сохранить
Save & Connect|Сохранить и подключиться
Upload|Загрузить
Submit|Подтвердить
None|Нет
Disabled|Отключено
Save preset|Сохранить пресет
WLED Settings|Настройки WLED
WiFi & Network|Wi‑Fi и сеть
LED & Hardware|Светодиоды и оборудование
Pin Info|Информация о выводах
2D Configuration|Настройки матрицы
User Interface|Интерфейс
DMX Output|Выход DMX
Sync Interfaces|Интерфейсы синхронизации
Time & Macros|Время и макросы
Usermods|Модули
Security & Updates|Безопасность и обновления
UI Settings|Настройки интерфейса
UI Appearance|Оформление
Device Name:|Имя устройства:
Enable simplified UI:|Упрощённый интерфейс:
Custom CSS:|Свой CSS:
UI Background|Фон интерфейса
BG image:|Фоновое изображение:
Holidays:|Праздники:
Clear local storage|Очистить локальные настройки
Refresh the main UI to apply changes.|Чтобы применить изменения, обновите главную страницу.
Language|Язык
Language:|Язык:
This setting applies to this browser.|Настройка действует в этом браузере.
Security & Update Setup|Безопасность и обновления
Settings PIN:|PIN настроек:
Passphrase:|Пароль:
Lock wireless (OTA) software update:|Заблокировать обновление по сети (OTA):
The password should be changed when OTA is enabled.|При включении OTA рекомендуется сменить пароль.
Disable OTA when not in use, otherwise an attacker can reflash device software!|Отключайте OTA, когда не пользуетесь: иначе устройство могут перепрошить посторонние!
Settings on this page are only changeable if OTA lock is disabled!|Настройки этой страницы можно менять только при отключённой блокировке OTA!
Deny access to WiFi settings if locked:|Запретить доступ к настройкам Wi‑Fi при блокировке:
Factory reset:|Сброс к заводским настройкам:
All settings and presets will be erased.|Все настройки и пресеты будут удалены.
Software Update|Обновление прошивки
Enable ArduinoOTA:|Включить ArduinoOTA:
Only allow update from same network/WiFi:|Разрешить обновление только из этой сети Wi‑Fi:
Backup & Restore|Резервное копирование и восстановление
Backup presets|Скачать копию пресетов
Restore presets|Восстановить пресеты
Backup configuration|Скачать копию настроек
Restore configuration|Восстановить настройки
For security reasons, passwords are not backed up.|В целях безопасности пароли не включаются в копию.
About|О программе
Installed version:|Установленная версия:
WLED Update|Обновление WLED
WLED Software Update|Обновление прошивки WLED
Latest release:|Последний выпуск:
Checking...|Проверка…
Auto update|Автообновление
Manual upload|Ручная загрузка
Ignore firmware validation|Игнорировать проверку прошивки
Revert update|Откатить обновление
Bootloader Update|Обновление загрузчика
Warning:|Внимание:
Only upload verified ESP32 bootloader files!|Загружайте только проверенные файлы загрузчика ESP32!
Update Bootloader|Обновить загрузчик
Updating...|Обновление…
Please do not close or refresh the page :)|Не закрывайте и не обновляйте страницу.
WiFi Settings|Настройки Wi‑Fi
WiFi & Network Settings|Настройки Wi‑Fi и сети
Wireless network|Беспроводная сеть
Scan|Поиск сетей
Ethernet Type|Тип Ethernet
DNS server address:|Адрес сервера DNS:
mDNS address (leave empty for no mDNS):|Имя mDNS (пусто — отключить):
Client IP:|IP устройства:
Not connected|Нет подключения
Configure Access Point|Точка доступа
AP SSID (leave empty for no AP):|Имя точки доступа (пусто — отключить):
Hide AP name:|Скрыть имя точки доступа:
AP password (leave empty for open):|Пароль точки доступа (пусто — без пароля):
Access Point WiFi channel:|Канал точки доступа:
AP opens:|Когда включать точку доступа:
No connection after boot|Нет связи после загрузки
Disconnected|При потере связи
Always|Всегда
Never (not recommended)|Никогда (не рекомендуется)
AP IP:|IP точки доступа:
Not active|Неактивна
WiFi Power|Питание Wi‑Fi
Disable WiFi sleep:|Отключить энергосбережение Wi‑Fi:
Max. TX power:|Максимальная мощность передачи:
LED Settings|Настройки светодиодов
LED setup|Настройка светодиодов
Total LEDs:|Всего светодиодов:
Global brightness factor:|Общий коэффициент яркости:
Enable automatic brightness limiter:|Включить автоматический ограничитель яркости:
Maximum PSU Current:|Максимальный ток блока питания:
Use per-output limiter:|Ограничивать ток отдельно на выходах:
LED outputs:|Выходы светодиодов:
LED memory usage:|Память светодиодов:
Show Advanced Settings|Показать дополнительные настройки
Make a segment for each output:|Создать сегмент для каждого выхода:
Color Order Override:|Переопределение порядка цветов:
Color & White|Цвет и белый
Hardware setup|Настройка оборудования
Buttons|Кнопки
Touch threshold:|Порог касания:
IR Remote|ИК‑пульт
Remote disabled|Пульт отключён
Relay|Реле
Invert|Инвертировать
Open drain|Открытый сток
General settings|Общие настройки
Power up|При включении питания
Turn LEDs on after power up/reset:|Включать светодиоды при подаче питания или перезапуске:
Bootup brightness:|Яркость при запуске:
Apply preset|Применить пресет
at boot (0 = none)|при запуске (0 — без пресета)
Transitions|Переходы
Default transition time:|Время перехода по умолчанию:
Timed light|Свет по таймеру
Default duration:|Длительность по умолчанию:
2D Set-up|Настройка матрицы
2D setup|Настройка матрицы
Strip or panel:|Лента или панель:
1D Strip|Лента 1D
2D Matrix|Матрица 2D
Matrix Generator|Генератор матрицы
Panel dimensions (WxH):|Размер панели (Ш×В):
Horizontal panels:|Панелей по горизонтали:
Vertical panels:|Панелей по вертикали:
Top|Сверху
Bottom|Снизу
Left|Слева
Right|Справа
Orientation:|Ориентация:
Horizontal|Горизонтальная
Vertical|Вертикальная
Serpentine:|Змейка:
Populate|Сгенерировать
Panel set-up|Настройка панелей
Number of panels:|Количество панелей:
LED panel layout|Схема светодиодных панелей
Gap file:|Файл пропусков:
Time Settings|Настройки времени
Time setup|Настройка времени
Get time from NTP server:|Получать время с сервера NTP:
Use 24h format:|Формат 24 часа:
Time zone:|Часовой пояс:
UTC offset:|Смещение от UTC:
Latitude:|Широта:
Longitude:|Долгота:
Get location|Определить местоположение
Clock|Часы
Countdown Mode:|Режим обратного отсчёта:
Macro Presets|Пресеты макросов
Time-Controlled Presets|Пресеты по расписанию
Add Timer|Добавить таймер
Sync Settings|Настройки синхронизации
Sync setup|Настройка синхронизации
Sync groups|Группы синхронизации
Send:|Отправлять:
Receive:|Принимать:
Send|Отправка
Receive|Приём
Enable Sync on start:|Включать синхронизацию при запуске:
Username:|Имя пользователя:
Password:|Пароль:
Enable MQTT:|Включить MQTT:
Broker:|Брокер:
DMX Settings|Настройки DMX
Usermod Settings|Настройки модулей
Usermod Setup|Настройка модулей
PIN required|Требуется PIN
Please enter settings PIN code|Введите PIN для доступа к настройкам
UDP Port:|Порт UDP:
2nd Port:|Второй порт:
WLED Broadcast|Передача WLED
Disabled. Enable ESP-NOW in WiFi settings.|Отключено. Включите ESP-NOW в настройках Wi-Fi.
Use ESP-NOW sync:|Синхронизация через ESP-NOW:
(in AP mode or no WiFi)|(в режиме точки доступа или без Wi-Fi)
Brightness,|Яркость,
Color,|Цвет,
Effects,|Эффекты,
and|и
Segment options,|Параметры сегмента,
bounds|границы
Send notifications on direct change:|Отправлять уведомления при прямом изменении:
Send notifications on button press or IR:|Отправлять уведомления при нажатии кнопки или использовании ИК-пульта:
Send Alexa notifications:|Отправлять уведомления Alexa:
Send Philips Hue change notifications:|Отправлять уведомления об изменениях Philips Hue:
UDP packet retransmissions:|Повторные отправки пакетов UDP:
Reboot required to apply changes.|Для применения изменений требуется перезагрузка.
Enable instance list:|Включить список устройств:
Make this instance discoverable:|Разрешить обнаружение этого устройства:
Realtime|Режим реального времени
Receive UDP realtime:|Принимать данные UDP в реальном времени:
Use main segment only:|Использовать только основной сегмент:
Respect LED Maps:|Учитывать карты светодиодов:
Network DMX input|Сетевой вход DMX
Type:|Тип:
Custom port|Другой порт
Port:|Порт:
Multicast:|Многоадресная рассылка:
Start universe:|Начальный юниверс:
Reboot required.|Требуется перезагрузка.
Check out|Посмотрите
Skip out-of-sequence packets:|Пропускать пакеты не по порядку:
DMX start address:|Начальный адрес DMX:
DMX segment spacing:|Интервал сегментов DMX:
E1.31 port priority:|Приоритет порта E1.31:
DMX mode:|Режим DMX:
Single RGB|Один RGB
Single DRGB|Один DRGB
Effect + White|Эффект + белый
Effect Segment|Эффект сегмента
Effect Segment + White|Эффект сегмента + белый
Multi RGB|Несколько RGB
Dimmer + Multi RGB|Диммер + несколько RGB
Multi RGBW|Несколько RGBW
Preset|Пресет
E1.31 info|Информация об E1.31
Timeout:|Тайм-аут:
Force max brightness:|Принудительная максимальная яркость:
Disable realtime gamma correction:|Отключить гамма-коррекцию в реальном времени:
Realtime LED offset:|Смещение светодиодов в реальном времени:
Wired DMX Input|Проводной вход DMX
DMX RX Pin:|Вывод DMX RX:
DMX TX Pin:|Вывод DMX TX:
DMX Enable Pin:|Вывод включения DMX:
DMX Port:|Порт DMX:
This firmware build does not include DMX Input support.|Эта сборка прошивки не поддерживает вход DMX.
This firmware build does not include DMX output support.|Эта сборка прошивки не поддерживает выход DMX.
Alexa Voice Assistant|Голосовой помощник Alexa
This firmware build does not include Alexa support.|Эта сборка прошивки не поддерживает Alexa.
Emulate Alexa device:|Эмулировать устройство Alexa:
Alexa invocation name:|Имя устройства для Alexa:
Also emulate devices to call the first|Также эмулировать устройства для вызова первых
presets|пресетов
MQTT and Hue sync connect to external hosts!|Синхронизация MQTT и Hue подключается к внешним устройствам!
This may impact the responsiveness of WLED.|Это может снизить скорость отклика WLED.
For best results, only use one of these services at a time.|Для наилучшей работы используйте только одну из этих служб одновременно.
(alternatively, connect a second ESP to them and use the UDP sync)|(либо подключите к ним второй ESP и используйте синхронизацию UDP)
This firmware build does not include MQTT support.|Эта сборка прошивки не поддерживает MQTT.
The MQTT credentials are sent over an unsecured connection.|Учётные данные MQTT передаются по незащищённому соединению.
Never use the MQTT password for another service!|Не используйте пароль MQTT для других служб!
Client ID:|Идентификатор клиента:
Device Topic:|Топик устройства:
Group Topic:|Топик группы:
Publish on button press:|Публиковать при нажатии кнопки:
Retain brightness & color messages:|Сохранять сообщения о яркости и цвете:
MQTT info|Информация о MQTT
This firmware build does not include Philips Hue support.|Эта сборка прошивки не поддерживает Philips Hue.
You can find the bridge IP and the light number in the 'About' section of the hue app.|IP-адрес моста и номер светильника указаны в разделе «О приложении» приложения Hue.
Poll Hue light|Опрос светильника Hue
between|между
every|каждые
ms:|мс:
Then, receive|Затем принимать
On/Off,|включение/выключение,
Brightness, and|яркость и
Color|цвет
Hue Bridge IP:|IP-адрес моста Hue:
Press the pushlink button on the bridge, after that save this page!|Нажмите кнопку сопряжения на мосту, затем сохраните эту страницу!
(when first connecting)|(при первом подключении)
Hue status:|Состояние Hue:
Disabled in this build|Отключено в этой сборке
Serial|Последовательный интерфейс
This firmware build does not support Serial interface.|Эта сборка прошивки не поддерживает последовательный интерфейс.
Baud rate:|Скорость передачи:
Keep at 115200 to use Improv. Some boards may not support high rates.|Для Improv оставьте 115200. Некоторые платы могут не поддерживать высокие скорости.
Recommended power supply for brightest white:|Рекомендуемый блок питания для максимальной яркости белого:
Automatically limits brightness to stay close to the limit.|Автоматически ограничивает яркость, чтобы не превышать заданный предел.
Keep at <1A if powering LEDs directly from the ESP 5V pin!|При питании светодиодов напрямую от вывода 5V ESP установите менее 1 А!
If using multiple outputs it is recommended to use per-output limiter.|При использовании нескольких выходов рекомендуется ограничивать ток каждого выхода отдельно.
Analog (PWM) and virtual LEDs cannot use automatic brightness limiter.|Для аналоговых (ШИМ) и виртуальных светодиодов автоматический ограничитель яркости недоступен.
Make sure you enter correct value for each LED output.|Укажите правильное значение для каждого выхода светодиодов.
If using multiple outputs with only one PSU, distribute its power proportionally amongst outputs.|При нескольких выходах и одном блоке питания распределите его мощность между выходами пропорционально.
⚠ Your power supply provides high current.|⚠ Блок питания обеспечивает большой ток.
To improve the safety of your setup,|Для безопасности установки
please use thick cables,|используйте толстые провода,
multiple power injection points and a fuse!|несколько точек подачи питания и предохранитель!
⚠ You might run into stability or lag issues.|⚠ Возможны нестабильная работа или задержки.
Use less than|Для лучшей работы используйте менее
800 LEDs per output|800 светодиодов на выход
for the best experience!|!
Custom bus start indices:|Свои начальные индексы шин:
Use Gamma correction for color:|Гамма-коррекция цвета:
(strongly recommended)|(настоятельно рекомендуется)
Use Gamma correction for brightness:|Гамма-коррекция яркости:
(not recommended)|(не рекомендуется)
Use Gamma value:|Значение гаммы:
White Balance correction:|Коррекция баланса белого:
Global override for Auto-calculate white:|Общее переопределение автоматического расчёта белого:
Brighter|Ярче
Accurate|Точнее
Dual|Двойной
Max|Макс.
Calculate CCT from RGB:|Вычислять цветовую температуру по RGB:
CCT IC used (Athom 15W):|Используется микросхема CCT (Athom 15W):
CCT blending (±100%):|Смешивание цветовой температуры (±100%):
Positive: additive blend, Negative: exclusive blend|Положительное значение: сложение, отрицательное: исключающее смешивание
Set to 0 when using 2-wire (reverse polarity) CCT strips|Для двухпроводных лент CCT с обратной полярностью установите 0
Disable internal pull-up/down:|Отключить внутреннюю подтяжку:
IR GPIO:|Вывод GPIO ИК-приёмника:
24-key RGB|RGB, 24 кнопки
24-key with CT|С цветовой температурой, 24 кнопки
40-key blue|Синий, 40 кнопок
44-key RGB|RGB, 44 кнопки
21-key RGB|RGB, 21 кнопка
6-key black|Чёрный, 6 кнопок
9-key red|Красный, 9 кнопок
JSON remote|Пульт JSON
Apply IR change to main segment only:|Применять команды ИК-пульта только к основному сегменту:
JSON file:|Файл JSON:
IR info|Информация об ИК-пульте
Relay GPIO:|Вывод GPIO реле:
Random Palettes|Случайные палитры
Use harmonic colors in|Использовать гармоничные цвета в
Random palettes|случайных палитрах
Random Palette|Случайная палитра
Cycle Time:|Период смены:
Default target brightness:|Целевая яркость по умолчанию:
Mode:|Режим:
Wait and set|Подождать и установить
Fade Color|Плавная смена цвета
Sunrise|Рассвет
Advanced|Дополнительно
Palette wrapping:|Зацикливание палитры:
Linear (wrap if moving)|Линейно (зацикливать при движении)
Linear (always wrap)|Линейно (всегда зацикливать)
Linear (never wrap)|Линейно (не зацикливать)
None (not recommended)|Нет (не рекомендуется)
Target refresh rate:|Целевая частота обновления:
⚠ Unlimited FPS Mode is experimental ⚠|⚠ Режим неограниченного FPS экспериментальный ⚠
⚠ High FPS Mode is experimental.|⚠ Режим высокой частоты кадров экспериментальный.
Please|Сначала
backup|сохраните резервную копию
WLED configuration and presets first!|настроек и пресетов WLED!
Config template:|Шаблон конфигурации:
Apply|Применить
Current local time is|Местное время:
unknown|неизвестно
seconds (max. 18 hours)|секунд (макс. 18 часов)
(opens new tab, only works in browser)|(открывается в новой вкладке, работает только в браузере)
Analog Clock overlay:|Наложение аналоговых часов:
First LED:|Первый светодиод:
Last LED:|Последний светодиод:
12h LED:|Светодиод отметки 12 часов:
Show 5min marks:|Показывать пятиминутные отметки:
Seconds (as trail):|Секунды (шлейфом):
Show clock overlay only if all LEDs are solid black:|Показывать часы только если все светодиоды полностью погашены:
Countdown Goal:|Цель обратного отсчёта:
Date:|Дата:
Time:|Время:
Presets can be used as macros for both JSON and HTTP API commands.|Пресеты можно использовать как макросы для команд JSON и HTTP API.
Enter the preset ID below.|Введите ниже идентификатор пресета.
Use 0 for the default action instead of a preset|Укажите 0 для действия по умолчанию вместо пресета
Timer & Alexa Presets|Пресеты таймера и Alexa
Countdown-Over Preset:|Пресет по окончании обратного отсчёта:
Timed-Light-Over Presets:|Пресеты по окончании таймера света:
Alexa On/Off Preset:|Пресет включения/выключения Alexa:
Button Action Presets|Пресеты действий кнопок
Analog Button setup|Настройка аналоговой кнопки
Please enter a 4 digit number|Введите четырёхзначное число
⚠ Unencrypted transmission. Be prudent when selecting PIN, do NOT use your banking, door, SIM, etc. pin!|⚠ Данные передаются без шифрования. Выбирайте PIN осторожно: НЕ используйте PIN банковской карты, двери, SIM-карты и т. п.!
To enable OTA, for security reasons you need to also enter the correct password!|Для включения OTA в целях безопасности необходимо также ввести правильный пароль!
⚠ Unencrypted transmission. An attacker on the same network can intercept form data!|⚠ Данные передаются без шифрования. Злоумышленник в той же сети может перехватить данные формы!
⚠ If you are using multiple VLANs (i.e. IoT or guest network) either set PIN or disable this option.|⚠ При использовании нескольких VLAN (например, сети IoT или гостевой сети) установите PIN или отключите эту опцию.
Disabling this option will make your device less secure.|Отключение этой опции снизит безопасность устройства.
⚠ Restoring presets/configuration will OVERWRITE your current presets/configuration.|⚠ Восстановление пресетов или конфигурации ПЕРЕЗАПИШЕТ текущие пресеты или конфигурацию.
Incorrect upload or configuration may require a factory reset or re-flashing of your ESP.|Неверная загрузка или конфигурация может потребовать сброса к заводским настройкам или перепрошивки ESP.
Contributors, dependencies and special thanks|Участники, зависимости и благодарности
A huge thank you to everyone who helped me create WLED!|Большое спасибо всем, кто помог создать WLED!
Licensed under the|Лицензия:
DNS & mDNS|DNS и mDNS
Empty or min. 8 characters|Пусто или не менее 8 символов
Temporary (no connection after boot)|Временно (нет подключения после загрузки)
Force 802.11g mode (ESP8266 only):|Принудительный режим 802.11g (только ESP8266):
Disabling WiFi sleep increases power consumption|Отключение энергосбережения Wi-Fi увеличивает потребление энергии,
but can help with connectivity issues and sync.|но может улучшить связь и синхронизацию.
WARNING: Modifying TX power may render device unreachable.|ВНИМАНИЕ: изменение мощности передачи может сделать устройство недоступным.
ESP-NOW Wireless|Беспроводная связь ESP-NOW
This firmware build does not include ESP-NOW support.|Эта сборка прошивки не поддерживает ESP-NOW.
Enable ESP-NOW:|Включить ESP-NOW:
Listen for events over ESP-NOW|Принимать события через ESP-NOW
Keep disabled if not using a remote or ESP-NOW sync, increases power consumption.|Оставьте выключенным, если не используете пульт или синхронизацию ESP-NOW: это увеличивает энергопотребление.
Last device seen:|Последнее обнаруженное устройство:
Linked MACs (10 max):|Привязанные MAC-адреса (не более 10):
Pressing Populate will create LED panel layout with pre-arranged matrix.|Кнопка «Сгенерировать» создаст схему панелей по заданным параметрам матрицы.
Values above|Значения выше
will not|не будут
affect final layout.|влиять на итоговую схему.
WARNING: You may need to update each panel parameters after they are generated.|ВНИМАНИЕ: после создания панелей может потребоваться изменить параметры каждой из них.
A matrix is made of 1 or more physical LED panels.|Матрица состоит из одной или нескольких физических светодиодных панелей.
Each panel can be of different size and/or have different LED orientation and/or starting point and/or layout.|Панели могут различаться размером, ориентацией светодиодов, начальной точкой и схемой.
Note: Gap file is a|Примечание: файл пропусков — это
file containing an array with number of elements equal to the matrix size.|файл с массивом, число элементов которого равно размеру матрицы.
A value of -1 means that pixel at that position is missing, a value of 0 means never paint that pixel, and 1 means regular pixel.|Значение -1 означает отсутствие пикселя, 0 — пиксель не загорается, 1 — обычный пиксель.
Proxy Universe|Проксируемый юниверс
from E1.31 to DMX (0=disabled)|из E1.31 в DMX (0 — отключено)
This will disable the LED data output to DMX configurable below|Это отключит настраиваемый ниже вывод данных светодиодов через DMX
Number of fixtures is taken from LED config page|Количество приборов берётся из настроек светодиодов
Channels per fixture (15 max):|Каналов на прибор (макс. 15):
Start channel:|Начальный канал:
Spacing between start channels:|Интервал между начальными каналами:
info|информация
WARNING: Channel gap is lower than channels per fixture.|ВНИМАНИЕ: интервал каналов меньше числа каналов на прибор.
This will cause overlap.|Это приведёт к перекрытию.
DMX Map|Карта DMX
DMX fixtures start LED:|Начальный светодиод приборов DMX:
Channel functions|Функции каналов
✔ Local UI settings saved!|✔ Локальные настройки интерфейса сохранены!
⚠ Could not access local storage. Make sure it is enabled in your browser.|⚠ Нет доступа к локальному хранилищу. Убедитесь, что оно включено в браузере.
The following UI customization settings are unique both to the WLED device and this browser.|Следующие настройки интерфейса привязаны к этому устройству WLED и браузеру.
You will need to set them again if using a different browser, device or WLED IP address.|При использовании другого браузера, устройства или IP-адреса WLED их потребуется задать заново.
I hate dark mode:|Отключить тёмную тему:
Why would you?|Зачем же?
Random BG image settings|Настройки случайного фонового изображения
✔ Configuration saved!|✔ Конфигурация сохранена!
⚠ Could not load configuration.|⚠ Не удалось загрузить конфигурацию.
only changable on ESP32|можно изменить только на ESP32
change requires reboot!|для изменения требуется перезагрузка!
Reboot after save?|Перезагрузить после сохранения?
Random|Случайный
Select slot|Выберите ячейку
Hex RGB|RGB в шестнадцатеричном формате
File editor|Редактор файлов
Custom palettes|Пользовательские палитры
Uses palette|Использует палитру
Single pixel|Один пиксель
Volume|Громкость
Frequency|Частота
Freeze|Заморозить
Effect speed|Скорость эффекта
Toggle labels|Показать или скрыть подписи
Effect intensity|Интенсивность эффекта
Custom 1|Параметр 1
Custom 2|Параметр 2
Custom 3|Параметр 3
Check 1|Переключатель 1
Check 2|Переключатель 2
Check 3|Переключатель 3
Swipe TL|Сдвиг к верхнему левому углу
Swipe TR|Сдвиг к верхнему правому углу
Swipe BR|Сдвиг к нижнему правому углу
Swipe BL|Сдвиг к нижнему левому углу
Made with|Сделано с
by|автор:
and the|и
To use built-in effects, use an override button below.|Чтобы использовать встроенные эффекты, нажмите одну из кнопок переопределения ниже.
You can return to realtime mode by pressing the star in the top left corner.|Чтобы вернуться в режим реального времени, нажмите звезду в левом верхнем углу.
For best performance, it is recommended to turn off the streaming source when not in use.|Для лучшей работы рекомендуется отключать источник потоковых данных, когда он не используется.
Show button labels|Показывать подписи кнопок
Color selection methods|Способы выбора цвета
Color Wheel|Цветовой круг
RGB sliders|Ползунки RGB
Quick color selectors|Быстрый выбор цветов
HEX color input|Ввод цвета HEX
Show bottom tab bar in PC mode|Показывать нижнюю панель вкладок в режиме ПК
Show preset IDs|Показывать идентификаторы пресетов
Set segment length instead of stop LED|Задавать длину сегмента вместо последнего светодиода
Always expand first segment|Всегда разворачивать первый сегмент
Enable custom CSS|Включить свой CSS
Enable custom Holidays list|Включить свой список праздников
Use effect default parameters|Использовать параметры эффекта по умолчанию
Power button preset override for On|Пресет включения для кнопки питания
Power button preset override for Off|Пресет выключения для кнопки питания
Sort presets by ID|Сортировать пресеты по идентификатору
Background opacity|Непрозрачность фона
Button opacity|Непрозрачность кнопок
BG image URL|Адрес фонового изображения
Random BG image|Случайное фоновое изображение
BG HEX color|Цвет фона в HEX
No pins available.|Нет доступных выводов.
Error loading pin info|Ошибка загрузки информации о выводах
Invalid Bus-config|Неверная конфигурация шины
HUB75 changes require a reboot|Для изменения HUB75 требуется перезагрузка
Please select a JSON file first!|Сначала выберите файл JSON!
Please visit the main UI first to load presets|Сначала откройте главный интерфейс для загрузки пресетов
Push inverted|Кнопка с инверсией
PIR sensor|Датчик движения PIR
Analog inverted|Аналоговый с инверсией
Other network...|Другая сеть…
, empty to not connect|, оставьте пустым, чтобы не подключаться
`.trim().split('\n').map(line => line.split('|')));
  Object.assign(dict, window.wledEffectI18n || {});
  window.wledTranslate = s => {
    let ru = false;
    try { ru = localStorage.getItem(key) === 'ru'; } catch (_) {}
    return ru && Object.prototype.hasOwnProperty.call(dict, s) ? dict[s] : s;
  };
  function boot() {
    const picker = document.getElementById('wledLanguage');
    let lang = 'en';
    try { lang = localStorage.getItem(key) === 'ru' ? 'ru' : 'en'; } catch (_) {}
    if (picker) {
      picker.value = lang;
      picker.addEventListener('change', () => {
        try { localStorage.setItem(key, picker.value); location.reload(); }
        catch (_) { picker.value = lang; }
      });
    }
    if (lang !== 'ru') return;
    document.documentElement.lang = lang;
    const word = s => Object.prototype.hasOwnProperty.call(dict,s) ? dict[s] : s;
    const skip = 'script,style,textarea,code,[contenteditable=true],[data-no-i18n],.pname,.sname';
    function text(n) {
      const p = n.parentElement;
      if (!p || p.closest(skip) || (p.tagName === 'OPTION' && !p.hasAttribute('value'))) return;
      const val = n.nodeValue, k = val.trim(), translated = word(k);
      if (k !== translated) n.nodeValue = val.replace(k, translated);
    }
    function attrs(el) {
      if (el.closest(skip)) return;
      for (const a of ['title','placeholder','aria-label']) {
        const v=el.getAttribute(a);
        if (v && word(v)!==v) el.setAttribute(a,word(v));
      }
    }
    function tree(root) {
      if (root.nodeType===3) return text(root);
      if (root.nodeType!==1 || root.closest(skip)) return;
      attrs(root);
      root.querySelectorAll('[title],[placeholder],[aria-label]').forEach(attrs);
      const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
      for (let n; (n=walk.nextNode());) text(n);
    }
    tree(document.documentElement);
    new MutationObserver(records => {
      for (const r of records) {
        if (r.type==='characterData') text(r.target);
        else if (r.type==='attributes') attrs(r.target);
        else for (const n of r.addedNodes) tree(n);
      }
    }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','placeholder','aria-label']});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',boot,{once:true});
  else boot();
})();
