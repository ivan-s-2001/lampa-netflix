# Совместимость с дополнениями Lampa

Проверка 2 декабря 2026 года. Каталог: https://lampaguide.com/plugins .

## Архитектурное решение

Обычные TMDB-карточки из главного экрана открываются штатным компонентом `full`.
Оформление применяется также к обычным ссылкам вида `?card=4610&media=movie&source=tmdb`.
Нативные DOM-узлы, обработчики, `link`, `props`, `data.movie`, события `start`, `build`,
`complite`, `archive` и стандартная группировка кнопок сохраняются. События не подделываются.
Плагин добавляет только свои классы, декоративное изображение. Обрезанный анонс убран; полное описание остаётся в штатном разделе.
Исходные заголовки, рейтинги, кнопки, скрытые контейнеры и обработчики не заменяются.

Canvas-карточка сохранена для специальных сеток и внешних провайдеров;
произвольные DOM-плагины в ней не поддерживаются. Главная остаётся canvas.

## Что выявлено в исходниках

- Online Mod, Synology: `full:complite`, вставка возле `.view--torrent`, запуск через `hover:enter`.
- RootU RuTube и iTunes: поиск `.view--trailer`, асинхронная загрузка, изменение `.hide`, свои плееры/выбор трейлера.
- Rating, CUB Rating, OMDB/Maxsm: `.full-start-new__rate-line`, `.rate--kp`, `.rate--imdb`; часть обращается к активной карточке после запроса.
- Logo: асинхронная замена содержимого `.full-start-new__title`.
- Редактор кнопок: перестановка/скрытие/группы и управление самими DOM-узлами. Обфусцированный исходник оценивался по доступным селекторам и в браузере.
- Torrent Manager, Trakt: дополнительные кнопки, собственные компоненты и хранилища; у Trakt также события плеера.
- TS Bridge/Preload: транспорт и плеер, а не только внешний вид карточки.
- Часть адресов — загрузчики других JS; проверены и целевые файлы, когда адрес указан в загрузчике.

Это качественная выборка разных механизмов, а не доказательство совместимости с большинством всех существующих плагинов.

## Проверка в браузере

В локальной Lampa загружены 12 реальных скриптов: RootU RuTube, iTunes, CUB Rating, Rating, Logo, Synology, Online Mod, Card Buttons Editor, Torrent Manager, TS Preload, TS Bridge, Color Vote.
На карточке 4610 сохранились реальные `start/build/complite`, `link`, `props`, данные фильма и добавленные кнопки.
В стандартном выборе источника появились Online Mod и Synology; выбор Online Mod открыл его компонент с `movie.id=4610`.
Проверены перенос иконок/подписей, отсутствие горизонтального переполнения, штатное скрытие источников и доступ через «Смотреть».

Ограничения, обнаруженные в тесте:

- iTunes: тайм-аут сервера трейлеров; RuTube и часть рейтингов: CORS браузера. Узлы кнопок создавались, позднее скрывались по собственной логике плагинов. Воспроизведение не подтверждено.
- Torrent Manager при поздней загрузке в уже запущенное приложение сообщил об отсутствующем object store IndexedDB. Полный сценарий менеджера не подтверждён.
- TS Bridge сообщил об ограничении Android-приложением; браузер не заменяет проверку на Android TV.
- Найденный публичный `levende/.../youtube.js` сейчас содержит только `// removed`: функциональность по нему проверять невозможно. Встроенный механизм YouTube Lampa не заменяется.
- Collections не удалось скачать. Альтернативные полные темы/замены компонента `full` могут конфликтовать друг с другом; универсальная совместимость не заявляется.
- Физические телевизор/телефон, NAS, клиенты загрузки и авторизация Trakt не проверялись.

## Инвентаризация адресов

25 адресов; 24 успешных скачивания, включая загрузчики и удалённую заглушку. Хеши и HTTP-статусы: `plugin-audit.json`.
Скрипт `node scripts/audit-plugins.cjs` скачивает источники в игнорируемую `.plugin-audit/`, не исполняя их.

| Образец | Адрес | Результат получения |
|---|---|---|
| card-buttons-editor | https://bylampa.github.io/card_buttons_editor.js | 200 |
| cinema | https://bylampa.github.io/cinema.js | 200 |
| collections | https://cub.red/plugin/collections | fetch failed |
| color-vote | https://bylampa.github.io/color_vote.js | 200 |
| cub-rating | https://plugin.rootu.top/cub-rating.js | 200 |
| free | https://nb557.github.io/plugins/free.js | 200 |
| interface | https://bylampa.github.io/interface.js | 200 |
| logo | https://lampaplugins.github.io/store/logo.js | 200 |
| maxsm-ratings | https://tvigl.github.io/plugins/maxsm_ratings.js | 200 |
| online-mod | https://nb557.github.io/plugins/online_mod.js | 200 |
| rating | https://nb557.github.io/plugins/rating.js | 200 |
| rating-omdb | https://tvigl.github.io/plugins/rating_omdb.js | 200 |
| rootu-rutube | https://plugin.rootu.top/rutube.js | 200 |
| rutube | https://tvigl.github.io/plugins/rutube.js | 200 |
| seasons-episodes | https://bylampa.github.io/seas_and_eps.js | 200 |
| synology | https://and7ey.github.io/lampa/synology_nas.js | 200 |
| tmdb-proxy | https://plugin.rootu.top/tmdb.js | 200 |
| torrent-download | https://lampame.github.io/main/td.js | 200 |
| torrent-manager-source | https://lampame.github.io/main/torrentmanager/torrentmanager.js | 200 |
| trailers | https://plugin.rootu.top/trailers.js | 200 |
| trakt | https://lampame.github.io/main/trakttv.js | 200 |
| trakt-source | https://lampame.github.io/main/TraktTV/TraktTV.js | 200 |
| ts-bridge | https://zgoly.github.io/lampa-plugins/ts-bridge.js | 200 |
| ts-preload | https://plugin.rootu.top/ts-preload.js | 200 |
| youtube | https://raw.githubusercontent.com/levende/lampa-plugins/master/youtube.js | 200; удалённая заглушка |
