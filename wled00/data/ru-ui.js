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
Checking GitHub for latest release...|Проверка последнего релиза на GitHub…
No newer stable version.|Более новой стабильной версии нет.
Downloading and verifying firmware...|Загрузка и проверка прошивки…
Uploading firmware...|Передача прошивки на контроллер…
No matching firmware for this board and variant.|Для этой платы и варианта сборки нет подходящей прошивки.
Missing board or firmware variant.|Не удалось определить плату или вариант сборки.
Cannot verify the firmware checksum.|Не удалось проверить контрольную сумму прошивки.
Incorrect firmware size.|Размер прошивки не совпадает.
Cannot attach firmware.|Не удалось прикрепить прошивку.
No stable release found.|Стабильный релиз не найден.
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
Stop automatic scans and keep the connected network until reboot|После подключения не сканировать и не менять сеть до перезагрузки
Ping the gateway and reconnect after two missed replies|Проверять шлюз через ping и переподключаться после двух пропущенных ответов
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
Sync browser local time|Подхватить местное время
New Year Chimes (once a year)|Московские куранты (1 раз в год)
Enable New Year Chimes:|Включить куранты 1 раз в год:
Start before midnight (sec):|Старт до 00:00 (сек):
Fireworks duration (sec):|Длительность салюта (сек):
Finale & year digits (sec):|Финал и цифры года (сек):
Show incoming year digits:|Показывать цифры года:
Show brightness (0 = current):|Яркость шоу (0 = текущая):
Fast test (42s)|Тест быстро (42 с)
Full test|Полный тест
Stop test|Стоп теста
Reset shown flag|Сбросить отметку года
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
Not found|Страница не найдена
404 Not Found|404 Страница не найдена
Akemi does not know where you are headed...|Акэми не знает, куда вы направляетесь…
Back to controls|К управлению
DMX Map|Карта DMX
WLED File Editor|Редактор файлов WLED
Select slot|Выберите слот
Hex RGB|RGB в HEX
File editor|Редактор файлов
Custom palettes|Свои палитры
Uses palette|С палитрой
Single pixel|Один диод
Volume|Громкость
Freeze|Заморозить
Toggle labels|Показать подписи
Custom 1|Параметр 1
Custom 2|Параметр 2
Custom 3|Параметр 3
Check 1|Опция 1
Check 2|Опция 2
Check 3|Опция 3
Swipe TL|Смахнуть влево вверх
Swipe TR|Смахнуть вправо вверх
Swipe BR|Смахнуть вправо вниз
Swipe BL|Смахнуть влево вниз
Made with|Сделано с любовью
by|автор
and the|и команда
To use built-in effects, use an override button below.|Для встроенных эффектов выберите вариант переключения ниже.
You can return to realtime mode by pressing the star in the top left corner.|Чтобы вернуться к потоку, нажмите звезду в левом верхнем углу.
For best performance, it is recommended to turn off the streaming source when not in use.|Для лучшей производительности отключайте источник потока, когда он не нужен.
WLED Live Preview|Предпросмотр WLED
WLED Message|Сообщение WLED
st|-я
panel:|панель:
Pressing Populate will create LED panel layout with pre-arranged matrix.|Кнопка «Сгенерировать» создаст схему панелей по заданным параметрам.
Values above|Значения выше
will not|не влияют
affect final layout.|на итоговую схему.
WARNING: You may need to update each panel parameters after they are generated.|Внимание! После генерации может потребоваться настройка отдельных панелей.
A matrix is made of 1 or more physical LED panels.|Матрица состоит из одной или нескольких светодиодных панелей.
Each panel can be of different size and/or have different LED orientation and/or starting point and/or layout.|Размер, направление, начало и разводка могут различаться у каждой панели.
Note: Gap file is a|Файл пропусков формата
file containing an array with number of elements equal to the matrix size.|содержит массив с одним элементом на каждую позицию матрицы.
A value of -1 means that pixel at that position is missing, a value of 0 means never paint that pixel, and 1 means regular pixel.|−1 означает отсутствующий диод, 0 запрещает его зажигать, 1 означает обычный диод.
Imma firin ma lazer (if it has DMX support)|Настройка устройств с поддержкой DMX
Proxy Universe|Проксируемая вселенная
from E1.31 to DMX (0=disabled)|из E1.31 в DMX (0 — выкл.)
This will disable the LED data output to DMX configurable below|При этом отключится описанный ниже вывод данных диодов через DMX
Number of fixtures is taken from LED config page|Количество приборов берётся из настроек диодов
Channels per fixture (15 max):|Каналов на прибор (до 15):
Start channel:|Первый канал:
Spacing between start channels:|Шаг между первыми каналами:
info|справка
WARNING: Channel gap is lower than channels per fixture.|Внимание! Шаг меньше числа каналов прибора.
This will cause overlap.|Каналы будут перекрываться.
DMX fixtures start LED:|Первый диод приборов DMX:
Channel functions|Функции каналов
Recommended power supply for brightest white:|Рекомендуемое питание для максимальной яркости белого:
Automatically limits brightness to stay close to the limit.|Автоматически регулирует яркость с учётом лимита.
Keep at <1A if powering LEDs directly from the ESP 5V pin!|При питании от вывода 5 В контроллера ESP задайте меньше 1 А!
If using multiple outputs it is recommended to use per-output limiter.|Для нескольких выходов рекомендуется отдельный лимит на каждый.
Analog (PWM) and virtual LEDs cannot use automatic brightness limiter.|Автоограничение недоступно для аналоговых (ШИМ) и виртуальных диодов.
mA|мА
Make sure you enter correct value for each LED output.|Проверьте значение для каждого выхода.
If using multiple outputs with only one PSU, distribute its power proportionally amongst outputs.|Если блок питания один, распределите мощность между выходами пропорционально.
⚠ Your power supply provides high current.|⚠ Блок питания рассчитан на большой ток.
To improve the safety of your setup,|Для безопасной работы
please use thick cables,|используйте провода достаточного сечения,
multiple power injection points and a fuse!|несколько точек подачи питания и предохранитель!
⚠ You might run into stability or lag issues.|⚠ Возможны задержки и нестабильная работа.
Use less than|Рекомендуется подключать меньше
800 LEDs per output|800 диодов на выход
for the best experience!|для стабильной работы.
Custom bus start indices:|Задать начальные индексы выходов:
Use Gamma correction for color:|Гамма-коррекция цвета:
(strongly recommended)|(настоятельно рекомендуется)
Use Gamma correction for brightness:|Гамма-коррекция яркости:
(not recommended)|(не рекомендуется)
Use Gamma value:|Значение гаммы:
White Balance correction:|Коррекция баланса белого:
Global override for Auto-calculate white:|Общий режим расчёта белого:
Brighter|Ярче
Accurate|Точнее
Max|Максимум
Calculate CCT from RGB:|Рассчитывать CCT из RGB:
CCT IC used (Athom 15W):|Микросхема CCT (Athom 15 Вт):
CCT blending (±100%):|Смешивание CCT (±100%):
Positive: additive blend, Negative: exclusive blend|Положительное значение — сложение, отрицательное — исключение
Set to 0 when using 2-wire (reverse polarity) CCT strips|Для двухпроводных лент CCT с переменой полярности укажите 0
Disable internal pull-up/down:|Отключить внутреннюю подтяжку:
IR GPIO:|GPIO ИК-приёмника:
24-key RGB|24 кнопки RGB
24-key with CT|24 кнопки с CT
40-key blue|40 кнопок, синий
44-key RGB|44 кнопки RGB
21-key RGB|21 кнопка RGB
6-key black|6 кнопок, чёрный
9-key red|9 кнопок, красный
JSON remote|Пульт JSON
Apply IR change to main segment only:|ИК-команды только для основного сегмента:
JSON file:|Файл JSON:
IR info|Об ИК-управлении
Relay GPIO:|GPIO реле:
ms|мс
Random Palettes|Случайные палитры
Use harmonic colors in|Использовать гармоничные цвета в
Random palettes|случайных палитрах
Random Palette|Случайная палитра
Cycle Time:|Период смены:
min|мин
Default target brightness:|Целевая яркость по умолчанию:
Mode:|Режим:
Wait and set|Установить после задержки
Fade Color|Плавная смена цвета
Advanced|Дополнительно
Palette wrapping:|Замыкание палитры:
Linear (wrap if moving)|Линейно (при движении)
Linear (always wrap)|Линейно (всегда)
Linear (never wrap)|Линейно (никогда)
None (not recommended)|Выкл. (не рекомендуется)
Target refresh rate:|Целевая частота кадров:
FPS|кадр/с
⚠ Unlimited FPS Mode is experimental ⚠|⚠ Режим без ограничения частоты экспериментальный ⚠
⚠ High FPS Mode is experimental.|⚠ Высокая частота кадров — экспериментальная функция.
Please|Сначала
backup|создайте резервную копию
WLED configuration and presets first!|настроек и пресетов WLED!
Config template:|Шаблон настроек:
Apply|Применить
Please enter a 4 digit number|Введите 4 цифры
⚠ Unencrypted transmission. Be prudent when selecting PIN, do NOT use your banking, door, SIM, etc. pin!|⚠ Данные передаются без шифрования. Не используйте PIN от карты, двери или SIM!
To enable OTA, for security reasons you need to also enter the correct password!|Для включения OTA также введите правильный пароль!
⚠ Unencrypted transmission. An attacker on the same network can intercept form data!|⚠ Данные формы передаются без шифрования. Их могут перехватить в вашей сети!
⚠ If you are using multiple VLANs (i.e. IoT or guest network) either set PIN or disable this option.|⚠ При нескольких VLAN, включая гостевую сеть или IoT, задайте PIN или отключите эту опцию.
Disabling this option will make your device less secure.|Отключение этой опции снизит защиту устройства.
⚠ Restoring presets/configuration will OVERWRITE your current presets/configuration.|⚠ Восстановление заменит текущие пресеты или настройки.
Incorrect upload or configuration may require a factory reset or re-flashing of your ESP.|Неверные данные могут потребовать сброса настроек или перепрошивки ESP.
Contributors, dependencies and special thanks|Участники, зависимости и благодарности
A huge thank you to everyone who helped me create WLED!|Спасибо всем, кто помог создать WLED!
Licensed under the|Лицензия
EUPL v1.2 license|EUPL версии 1.2
WLED Broadcast|Рассылка WLED
UDP Port:|Порт UDP:
2nd Port:|Второй порт:
Disabled. Enable ESP-NOW in WiFi settings.|Отключено. Включите ESP-NOW в настройках Wi-Fi.
Use ESP-NOW sync:|Синхронизация ESP-NOW:
(in AP mode or no WiFi)|(в режиме точки доступа или без Wi-Fi)
Brightness,|Яркость,
Color,|Цвет,
Effects,|Эффекты,
and|и
Segment options,|Настройки сегмента,
bounds|границы
Send notifications on direct change:|Уведомлять при прямом изменении:
Send notifications on button press or IR:|Уведомлять при нажатии кнопки или ИК-команде:
Send Alexa notifications:|Отправлять уведомления Alexa:
Send Philips Hue change notifications:|Уведомлять об изменениях Philips Hue:
UDP packet retransmissions:|Повторные отправки UDP:
Reboot required to apply changes.|Для применения нужна перезагрузка.
Enable instance list:|Список устройств:
Make this instance discoverable:|Обнаружение этого устройства:
Realtime|В реальном времени
Receive UDP realtime:|Принимать поток UDP:
Use main segment only:|Только основной сегмент:
Respect LED Maps:|Учитывать карты диодов:
Network DMX input|Сетевой вход DMX
Type:|Тип:
Custom port|Свой порт
Port:|Порт:
Multicast:|Групповая рассылка:
Start universe:|Первая вселенная:
Reboot required.|Нужна перезагрузка.
Check out|См. также
Skip out-of-sequence packets:|Пропускать пакеты вне очереди:
DMX start address:|Начальный адрес DMX:
DMX segment spacing:|Шаг сегментов DMX:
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
E1.31 info|Об E1.31
Timeout:|Тайм-аут:
Force max brightness:|Максимальная яркость:
Disable realtime gamma correction:|Отключить гамма-коррекцию потока:
Realtime LED offset:|Смещение диодов потока:
Wired DMX Input|Проводной вход DMX
DMX RX Pin:|Вывод DMX RX:
DMX TX Pin:|Вывод DMX TX:
DMX Enable Pin:|Вывод включения DMX:
DMX Port:|Порт DMX:
This firmware build does not include DMX Input support.|В этой сборке нет входа DMX.
This firmware build does not include DMX output support.|В этой сборке нет выхода DMX.
Alexa Voice Assistant|Голосовой помощник Alexa
This firmware build does not include Alexa support.|В этой сборке нет поддержки Alexa.
Emulate Alexa device:|Эмулировать устройство Alexa:
Alexa invocation name:|Имя для вызова Alexa:
Also emulate devices to call the first|Также эмулировать устройства для вызова первых
presets|пресетов
MQTT and Hue sync connect to external hosts!|MQTT и Hue подключаются к внешним узлам!
This may impact the responsiveness of WLED.|Это может замедлить отклик WLED.
For best results, only use one of these services at a time.|Желательно использовать только одну службу одновременно.
(alternatively, connect a second ESP to them and use the UDP sync)|Можно подключить их ко второму ESP и включить синхронизацию UDP.
This firmware build does not include MQTT support.|В этой сборке нет поддержки MQTT.
The MQTT credentials are sent over an unsecured connection.|Данные MQTT передаются без шифрования.
Never use the MQTT password for another service!|Не используйте пароль MQTT в других службах!
Client ID:|ID клиента:
Device Topic:|Тема устройства:
Group Topic:|Тема группы:
Publish on button press:|Публиковать при нажатии кнопки:
Retain brightness & color messages:|Сохранять сообщения яркости и цвета:
MQTT info|О MQTT
This firmware build does not include Philips Hue support.|В этой сборке нет поддержки Philips Hue.
You can find the bridge IP and the light number in the 'About' section of the hue app.|IP моста и номер лампы указаны в разделе «О программе» приложения Hue.
Poll Hue light|Опрос лампы Hue
every|каждые
ms:|мс:
Then, receive|Затем получать
On/Off,|Вкл./выкл.,
Brightness, and|яркость и
Hue Bridge IP:|IP моста Hue:
Press the pushlink button on the bridge, after that save this page!|Нажмите кнопку на мосту и сохраните эту страницу!
(when first connecting)|(при первом подключении)
Hue status:|Состояние Hue:
Disabled in this build|Отключено в этой сборке
Serial|Последовательный порт
This firmware build does not support Serial interface.|В этой сборке нет последовательного интерфейса.
Baud rate:|Скорость порта:
Keep at 115200 to use Improv. Some boards may not support high rates.|Для Improv оставьте 115200. Некоторые платы не поддерживают высокую скорость.
North Korea|КНДР
IST (India)|IST (Индия)
CA-Saskatchewan|Канада, Саскачеван
HST (Hawaii)|HST (Гавайи)
NOVT (Novosibirsk)|NOVT (Новосибирск)
AKST/AKDT (Anchorage)|AKST/AKDT (Анкоридж)
PKT (Pakistan)|PKT (Пакистан)
BRT (Brasília)|BRT (Бразилиа)
AWST (Perth)|AWST (Перт)
seconds (max. 18 hours)|секунд (до 18 часов)
Current local time is|Местное время
unknown|неизвестно
(opens new tab, only works in browser)|(в новой вкладке браузера)
Analog Clock overlay:|Аналоговые часы поверх эффекта:
First LED:|Первый диод:
Last LED:|Последний диод:
12h LED:|Диод на 12 часах:
Show 5min marks:|Метки каждые 5 минут:
Seconds (as trail):|Секунды со следом:
Show clock overlay only if all LEDs are solid black:|Показывать часы только на полностью чёрном фоне:
Countdown Goal:|Конец отсчёта:
Date:|Дата:
Time:|Время:
Presets can be used as macros for both JSON and HTTP API commands.|Пресеты могут выполнять макросы команд JSON и HTTP API.
Enter the preset ID below.|Введите ID пресета ниже.
Use 0 for the default action instead of a preset|0 — действие по умолчанию вместо пресета
Timer & Alexa Presets|Пресеты таймера и Alexa
Countdown-Over Preset:|Пресет конца отсчёта:
Timed-Light-Over Presets:|Пресеты завершения таймера:
Alexa On/Off Preset:|Пресет включения и выключения Alexa:
Button Action Presets|Пресеты кнопок
Analog Button setup|Настройка аналоговой кнопки
✔ Local UI settings saved!|✔ Локальные настройки сохранены!
⚠ Could not access local storage. Make sure it is enabled in your browser.|⚠ Хранилище недоступно. Разрешите его использование в браузере.
The following UI customization settings are unique both to the WLED device and this browser.|Эти настройки интерфейса действуют только для текущего устройства WLED и браузера.
You will need to set them again if using a different browser, device or WLED IP address.|При смене браузера, устройства или IP-адреса задайте их заново.
I hate dark mode:|Светлая тема:
Why would you?|Зачем вам это?
Random BG image settings|Случайный фон
✔ Configuration saved!|✔ Настройки сохранены!
⚠ Could not load configuration.|⚠ Не удалось загрузить настройки.
Global I|Общие шины I
C & SPI|C и SPI
C GPIOs (HW)|C (аппаратные GPIO)
SPI GPIOs (HW)|GPIO SPI (аппаратные)
only changable on ESP32|меняются только на ESP32
change requires reboot!|изменение требует перезагрузки!
Reboot after save?|Перезагрузить после сохранения?
Empty or min. 8 characters|Пусто или минимум 8 символов
Temporary (no connection after boot)|Временно (без подключения после запуска)
Force 802.11g mode (ESP8266 only):|Только 802.11g (ESP8266):
Disabling WiFi sleep increases power consumption|Отключение сна Wi-Fi увеличивает энергопотребление,
but can help with connectivity issues and sync.|но может улучшить связь и синхронизацию.
WARNING: Modifying TX power may render device unreachable.|Внимание! Изменение мощности передатчика может сделать устройство недоступным.
ESP-NOW Wireless|Беспроводная связь ESP-NOW
This firmware build does not include ESP-NOW support.|В этой сборке нет поддержки ESP-NOW.
Enable ESP-NOW:|Включить ESP-NOW:
Listen for events over ESP-NOW|Принимать события ESP-NOW
Keep disabled if not using a remote or ESP-NOW sync, increases power consumption.|Отключите, если не используете пульт или синхронизацию ESP-NOW, чтобы снизить расход энергии.
Last device seen:|Последнее устройство:
Linked MACs (10 max):|Связанные MAC-адреса (до 10):
Help|Справка
Release:|Выпуск:
Latest release: Checking...|Проверка последнего выпуска…
Latest version:|Последняя версия:
No usermod custom web page set.|Страница пользовательского модуля не задана.
Welcome!|Добро пожаловать!
Welcome to WLED!|Добро пожаловать в WLED!
A versatile tool for controlling LEDs|Управление светодиодами
Find out more at wled.me|Подробнее на wled.me
Next steps:|Дальнейшие шаги:
Connect to your local WiFi here!|Подключитесь к своей сети Wi-Fi!
WiFi settings|Настройки Wi-Fi
Just trying this out in AP mode?|Пробуете режим точки доступа?
To the controls!|К управлению!
WLED Palette Editor|Редактор палитр WLED
Generate|Создать
Distribute|Распределить
Copy|Копировать
Paste|Вставить
Delete|Удалить
preview on selected segments|предпросмотр в выбранных сегментах
Warning: Adding many custom palettes might cause stability issues, create|Много своих палитр может снизить стабильность. Создавайте
backups|резервные копии
Download more palettes|Скачать палитры
Back to the controls|К управлению
WLED Pixel Art Converter|Конвертер пиксельной графики WLED
Convert image to WLED JSON (pixel art on WLED matrix)|Преобразование изображения в JSON для матрицы WLED
Led setup:|Разводка:
Serpentine, first row right to left <-|Змейка, первый ряд справа налево ←
Serpentine, first row left to right ->|Змейка, первый ряд слева направо →
Output format:|Формат вывода:
Color code format:|Формат кода цвета:
Addressing:|Адресация:
Hybrid ("f0f0f0",10, 17, "f4f4f4")|Смешанная («f0f0f0»,10, 17, «f4f4f4»)
Range (10, 17, "f4f4f4")|Диапазон (10, 17, «f4f4f4»)
Single ("f4f4f4")|Одиночная («f4f4f4»)
Brightness:|Яркость:
Max no of colors/JSON:|Максимум цветов на JSON:
HA Device ID:|ID устройства HA:
HA Device Unique ID:|Уникальный ID устройства HA:
HA Device Name:|Имя устройства HA:
Device IP/host name:|IP или имя устройства:
Target segment id:|ID сегмента:
Scale image|Масштабировать
Drop image here|Перетащите изображение сюда
or|или
Click to select a file|Нажмите для выбора файла
Version 1.0.8|Версия 1.0.8
Help/About|Справка
Image Tool|Изображения
Other Tools|Другие инструменты
Target Segment|Целевой сегмент
Images on Device|Изображения на устройстве
Upload New Image|Загрузить изображение
Drop image or click to select|Перетащите или выберите изображение
Crop & Adjust Image|Обрезка и коррекция
Match Aspect Ratio|Сохранить пропорции
Match Size (1:1)|Размер 1:1
Full Size|Полный размер
Reset|Сбросить
Rotation:|Поворот:
snap|привязка
Zoom:|Масштаб:
Preview at target resolution|Предпросмотр в целевом разрешении
Dark Pixel Cutoff|Порог тёмных пикселей
Background Color|Цвет фона
Output size:|Размер результата:
Filename|Имя файла
image|изображение
.gif will be added|расширение .gif добавится автоматически
Convert & Upload to WLED|Преобразовать и загрузить в WLED
Text to show|Отображаемый текст
Enter text|Введите текст
Preview - actual display may differ|Предпросмотр может отличаться от результата
Settings|Настройки
Font|Шрифт
Available Tokens|Доступные подстановки
- HH:MM AM/PM|- ЧЧ:ММ AM/PM
- HH:MM|- ЧЧ:ММ
- DD.MM.YYYY|- ДД.ММ.ГГГГ
- Day.Month|- День.Месяц
- Month/Day|- Месяц/День
- Year|- Год
- Year 2-digit|- Год (2 цифры)
- Hours|- Часы
- Minutes|- Минуты
- Seconds|- Секунды
- Month number|- Номер месяца
- Day number|- День месяца
- Month (Jan)|- Месяц (янв)
- Month (January)|- Месяц (январь)
- Weekday (Mon)|- День недели (пн)
- Weekday (Monday)|- День недели (понедельник)
Tips:|Советы:
• Mix text and tokens: "It's #HHMM O'Clock" or "#HH:#MM:#SS"|• Совмещайте текст и подстановки, например «Сейчас #HHMM» или «#HH:#MM:#SS»
• Add '0' suffix for leading zeros: #TIME0, #HH0, etc.|• Добавьте 0 в конце для ведущих нулей, например #TIME0 или #HH0.
Custom Fonts|Свои шрифты
FX uses first 5 fonts only|Эффект использует только первые 5 шрифтов
Download Classic WLED Fonts|Скачать классические шрифты WLED
Not available in 1D|Недоступно на ленте
Loading tools...|Загрузка инструментов…
Pixel Magic Tool|Инструмент Pixel Magic
It is a tool that converts any image into code in|Преобразование изображения в код
format for|для
panels|панелей
Hostname|Имя узла
Preset Name|Имя пресета
Pattern|Узор
Individual|По одному
Index|Индекс
Range|Диапазон
Output|Вывод
Device|Устройство
Unique Id|Уникальный ID
Friendly Name|Название
Segment Id|ID сегмента
Segment 0|Сегмент 0
Animation|Анимация
Transparent Image|Прозрачное изображение
Resize Image|Изменить размер
Height|Высота
Frames|Кадры
Duration|Длительность
sec|с
Transition|Переход
Choose a color|Выберите цвет
Color that will replace the|Цвет для замены
transparent pixels|прозрачных пикселей
in the image|изображения
Images upload to WLED|Загрузка изображений в WLED
upload|загрузить
Select image|Выберите изображение
Drag and drop a file here or click to select a local file|Перетащите файл сюда или нажмите для выбора
Copy to Clipboard|Копировать в буфер
Download|Скачать
Simulate|Симуляция
LED:|диод:
Dimensions (WxH):|Размеры (Ш×В):
Offset X:|Смещение X:
(offset from top-left corner in # LEDs)|(смещение от верхнего левого угла в диодах)
Panel|Панель
Matrix Dimensions (W*H=LC):|Размер матрицы (Ш×В):
mA/LED:|мА на диод:
max. mA/LED:|макс. мА на диод:
PSU:|Блок питания:
Custom|Своё значение
Color Order:|Порядок цветов:
Swap:|Поменять местами:
Clock:|Тактовая частота:
Slowest|Самая низкая
Slow|Медленно
Normal|Обычная
Fast|Быстро
Fastest|Самая высокая
Start:|Начало:
Length:|Длина:
Driver:|Драйвер:
Host:|Узел:
Reversed|Обратный порядок
Inverted output|Инверсия выхода
Skip first LEDs:|Пропустить первые диоды:
Off Refresh|Обновлять при выключении
Auto-calculate W channel from RGB:|Вычислять белый канал из RGB:
No. of Panels:|Количество панелей:
55mA (typ. 5V WS281x)|55 мА (обычные WS281x на 5 В)
35mA (eco WS2812)|35 мА (экономичные WS2812)
30mA (typ. 12V)|30 мА (обычные на 12 В)
12mA (WS2815)|12 мА (WS2815)
15mA (seed/fairy pixels)|15 мА (гирлянда)
Debug|Отладка
Build|Сборка
Signal strength|Уровень сигнала
Last reconnect|Последнее переподключение
Connection lost|Связь потеряна
Gateway ping failed|Шлюз не ответил на ping
Reconnect requested|По запросу прошивки
Uptime|Время работы
Time|Время
Free heap|Свободная память
Free PSRAM|Свободная PSRAM
Total LEDs|Всего диодов
Estimated current|Расчётный ток
Average FPS|Средняя частота кадров
MAC address|MAC-адрес
CPU clock|Частота процессора
Flash size|Объём флеш-памяти
Filesystem|Файловая система
Environment|Платформа
Current instance:|Текущее устройство:
Connection to light failed!|Нет связи с контроллером!
Copied to clipboard!|Скопировано в буфер обмена!
Could not load Node list!|Не удалось загрузить список устройств!
No segments!|Нет сегментов!
Empty response|Пустой ответ
Timer deactivated.|Таймер выключен.
Other lights in the network will now sync to this one.|Остальные устройства сети синхронизируются с этим.
This light and other lights in the network will no longer sync.|Синхронизация с другими устройствами сети выключена.
You need at least 2 presets to make a playlist!|Для плейлиста нужно хотя бы два пресета!
You need to have multiple segments to delete one!|Нельзя удалить единственный сегмент!
Change effect|Сменить эффект
Change palette|Сменить палитру
Settings saved.|Настройки сохранены.
Settings saved|Настройки сохранены
Rebooting...|Перезагрузка…
`.trim().split('\n').map(line => line.split('|')));
  Object.assign(dict, window.wledEffectI18n || {});
  window.wledTranslate = s => {
    let ru = false;
    try { ru = localStorage.getItem(key) === 'ru'; } catch (_) {}
    return ru && Object.prototype.hasOwnProperty.call(dict, s) ? dict[s] : s;
  };
  // AI: below section was generated by an AI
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
    // The settings page may be open inside the main UI.
    window.addEventListener('storage', e => {
      if (e.key === key && e.newValue !== lang) location.reload();
    });
    if (lang !== 'ru') return;
    document.documentElement.lang = lang;
    const word = s => Object.prototype.hasOwnProperty.call(dict,s) ? dict[s] : s;
    const skip = 'script,style,textarea,code,[contenteditable=true],[data-no-i18n],.pname,.sname';
    function text(n) {
      const p = n.parentElement;
      if (!p || p.closest(skip)) return;
      const val = n.nodeValue, k = val.trim(), label = k.replace(/\s+/g,' ');
      const parts = label.match(/^(Panel|Matrix Dimensions \(W\*H=LC\):|Segment|Output) (\d[\d x=]*)$/);
      const translated = parts ? word(parts[1]) + ' ' + parts[2] : word(label);
      if (translated === label) return;
      // Preserve the submitted value of options that originally used their label.
      if (p.tagName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', p.value);
      n.nodeValue = val.replace(k, translated);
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
  // AI: end
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',boot,{once:true});
  else boot();
})();
