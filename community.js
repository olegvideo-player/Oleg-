// === ОЛЕГ 2.4: ПОЛНЫЙ ПЕРЕВОД ВСЕГО ИНТЕРФЕЙСА RU <-> EN ===
(function() {
  var isEnMode = false;
  var dRuEn = {
    'Олег': 'Oleg', 'Темная': 'Dark', 'Светлая': 'Light', '+ Опубликовать': '+ Upload', 'Найти': 'Search',
    '🛡 Защита 1.5': '🛡 Shield 1.5', '🛡 Защита 1.9': '🛡 Shield 1.9', '🛡 Защита 2.2': '🛡 Shield 2.2',
    'Не для детей (2007)': 'Not for kids (2007)', 'Для всех возрастов': 'All ages', 'Для детей': 'For kids',
    'Повар спрашивает Повара мем': 'Chef asks Chef meme',
    '8 800 555 35 35 (С Новым 2006 годом!)': '8 800 555 35 35 (Happy New Year 2006!)',
    'Канал:': 'Channel:', 'Смотреть': 'Watch', 'Подписки': 'Subscriptions', '← Назад': '← Back',
    'Подписаться': 'Subscribe', 'Вы подписаны': 'Subscribed', 'Библиотека': 'Library',
    '+ Создать плейлист': '+ Create playlist', 'Мои плейлисты': 'My playlists',
    'История просмотра': 'Watch history', 'Очистить историю': 'Clear history',
    'Плейлист пока пуст. Откройте видео и нажмите + В плейлист.': 'Playlist is empty. Open a video and tap + Playlist.',
    'О канале:': 'About channel:', 'Настроить канал': 'Customize channel', '+ Загрузить видос': '+ Upload video',
    '🔗 Поделиться своим каналом': '🔗 Share my channel', '🔗 Поделиться каналом': '🔗 Share channel',
    'Мои загруженные видео (нажми для управления):': 'My uploaded videos (tap to manage):',
    'Вы ещё не загрузили ни одного видео.': 'You have not uploaded any videos yet.',
    'Нажмите, чтобы изменить превью, название, скачать или удалить': 'Tap to edit thumbnail, title, download or delete',
    'Управление видео': 'Manage video', '▶ Смотреть видео': '▶ Watch video',
    '✏ Изменить название и описание': '✏ Edit title & description', '🖼 Изменить превьюшку': '🖼 Change thumbnail',
    '⬇ Скачать на устройство': '⬇ Download to device', '🗑 Удалить видео навсегда': '🗑 Delete video forever',
    'Закрыть': 'Close', 'Повернуть': 'Rotate', 'X Вернуть экран': 'X Exit rotate', 'Автор:': 'Author:',
    '+ В плейлист': '+ Playlist', 'Поделиться': 'Share', 'Описание:': 'Description:',
    '▼ Ещё': '▼ More', '▲ Свернуть': '▲ Less', 'Оценки': 'Ratings', 'Просмотры': 'Views', 'Дата выхода': 'Release date',
    'Комментарии (🛡 Автомодерация)': 'Comments (🛡 Auto-Mod)', 'Ок': 'OK', 'Ответить': 'Reply',
    'Пожаловаться': 'Report', 'Пока нет комментариев. Будь первым!': 'No comments yet. Be the first!',
    'Добавить в плейлист': 'Add to playlist', 'Настройки канала': 'Channel settings',
    '1. Название:': '1. Name:', '2. Описание:': '2. Description:', '3. Аватарка из галереи:': '3. Avatar from gallery:',
    '4. Цвет кружка:': '4. Badge color:', 'Сохранить': 'Save', 'Отмена': 'Cancel', 'Студия Олег': 'Oleg Studio',
    '1. Видеофайл:': '1. Video file:', '2. Превьюшка (картинка):': '2. Thumbnail (image):',
    '3. Название:': '3. Title:', '4. Описание:': '4. Description:', '5. Аудитория:': '5. Audience:',
    'Опубликовать': 'Publish', 'Главная': 'Home', 'Музыка': 'Music', '🎵 Музыка': '🎵 Music',
    'Гость': 'Guest', 'Вы сейчас Гость (войдите в аккаунт)': 'You are Guest (sign in)',
    '+ Создать новый аккаунт': '+ Create new account', 'Сменить / Войти в аккаунт': 'Switch / Sign in',
    '🎬 Видео': '🎬 Videos', '🎬 Видео канала': '🎬 Channel videos', '💬 Сообщество': '💬 Community',
    'Написать пост для Олегончан:': 'Write a post for Olegonchane:', 'Опубликовать пост': 'Publish post',
    'Удалить': 'Delete', 'Сегодня': 'Today', 'Только что': 'Just now',
    'Классика 2005 года.': '2005 classic meme.', 'Архив 2006 года.': '2006 TV archive.'
  };
  var dEnRu = {};
  for (var k in dRuEn) if (dRuEn.hasOwnProperty(k)) dEnRu[dRuEn[k]] = k;
  var pRuEn = {
    'Поиск по Олегу (Пацан, 2007)': 'Search Oleg (Patsan, 2007)',
    'Комментарий (без ссылок и спама)...': 'Comment (no links or spam)...',
    'Комментарий к посту...': 'Comment on post...',
    'Поделитесь новостью или мемом...': 'Share news or a meme...'
  };
  var pEnRu = {};
  for (var pk in pRuEn) pEnRu[pRuEn[pk]] = pk;

  function tr(s, toEn) {
    if (toEn) {
      if (dRuEn[s]) return dRuEn[s];
      return s.replace(/^Смотреть позже \((\d+)\)$/, 'Watch later ($1)').replace(/^Лайк \((\d+)\)$/, 'Like ($1)')
              .replace(/^Дизлайк \((\d+)\)$/, 'Dislike ($1)').replace(/^👁 (\d+) просм\.$/, '👁 $1 views')
              .replace(/^Загружено видео: (\d+)$/, 'Uploaded videos: $1').replace(/(\d[\d\s]*) подписчиков/, '$1 subscribers')
              .replace(/(\d+) тыс\. просм\./, '$1K views');
    } else {
      if (dEnRu[s]) return dEnRu[s];
      return s.replace(/^Watch later \((\d+)\)$/, 'Смотреть позже ($1)').replace(/^Like \((\d+)\)$/, 'Лайк ($1)')
              .replace(/^Dislike \((\d+)\)$/, 'Дизлайк ($1)').replace(/^👁 (\d+) views$/, '👁 $1 просм.')
              .replace(/^Uploaded videos: (\d+)$/, 'Загружено видео: $1').replace(/(\d[\d\s]*) subscribers/, '$1 подписчиков')
              .replace(/(\d+)K views/, '$1 тыс. просм.');
    }
  }

  function runTr() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), n;
    while ((n = w.nextNode())) {
      var raw = n.nodeValue, t = raw.trim();
      if (!t) continue;
      var out = tr(t, isEnMode);
      if (out !== t) n.nodeValue = raw.replace(t, out);
    }
    var ins = document.querySelectorAll('input, textarea');
    for (var i = 0; i < ins.length; i++) {
      var ph = ins[i].placeholder;
      if (ph && (isEnMode ? pRuEn[ph] : pEnRu[ph])) ins[i].placeholder = isEnMode ? pRuEn[ph] : pEnRu[ph];
    }
  }

  document.addEventListener('click', function(e) {
    var b = e.target;
    if (!b || b.tagName !== 'BUTTON') return;
    var tx = (b.innerText || '').trim();
    if (tx === 'RU / EN' || tx === 'EN / RU') {
      setTimeout(function() { isEnMode = (b.innerText.trim() === 'EN / RU'); runTr(); }, 30);
    } else if (isEnMode) setTimeout(runTr, 60);
  }, false);

  setInterval(function() { if (isEnMode) runTr(); }, 400);
})();
