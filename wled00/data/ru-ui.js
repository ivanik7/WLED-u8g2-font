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
