(function (global) {
  'use strict';

  global.DevTalkRawData = global.DevTalkRawData || {};

  global.DevTalkRawData.level1_nouns = [
    {
      id: 'l1_bug',
      questionRu: 'Что в IT означает «bug»?',
      termEn: 'bug',
      termPronunciationRu: '[баг]',
      options: [
        {
          textEn: 'Software error',
          textRu: 'Ошибка в программе',
          pronunciationRu: '[со́фтвеа э́рор]',
          type: 'correct',
          explanationRu: 'В разработке багом называют ошибку или сбой в работе программы, из-за которого она ведёт себя неправильно.'
        },
        {
          textEn: 'Small insect',
          textRu: 'Маленькое насекомое',
          pronunciationRu: '[смол и́нсект]',
          type: 'literal',
          explanationRu: 'В обычном английском bug — это жук или мелкое насекомое. По легенде термин закрепился после реального мотылька в реле компьютера в 1947 году.'
        },
        {
          textEn: 'Security key',
          textRu: 'Ключ безопасности',
          pronunciationRu: '[секью́рити ки]',
          type: 'trap',
          explanationRu: 'Ключ безопасности никак не связан со словом bug — для этого в IT используют термины key или token.'
        }
      ]
    },
    {
      id: 'l1_cookie',
      questionRu: 'Что в IT означает «cookie»?',
      termEn: 'cookie',
      termPronunciationRu: '[ку́ки]',
      options: [
        {
          textEn: 'Small browser data file',
          textRu: 'Небольшой файл данных в браузере',
          pronunciationRu: '[смол бра́узер де́йта файл]',
          type: 'correct',
          explanationRu: 'Куки — это небольшой фрагмент данных, который сайт сохраняет в браузере, чтобы помнить ваш вход, язык или корзину.'
        },
        {
          textEn: 'Baked sweet snack',
          textRu: 'Сладкое печенье',
          pronunciationRu: '[бейкт свит снэк]',
          type: 'literal',
          explanationRu: 'В повседневном английском cookie — это просто печенье. В IT название пришло от «magic cookie» — пакета данных, передаваемого между программами.'
        },
        {
          textEn: 'Encrypted password',
          textRu: 'Зашифрованный пароль',
          pronunciationRu: '[инкри́птид па́сворд]',
          type: 'trap',
          explanationRu: 'Пароли в открытом или зашифрованном виде обычно не называют куками — cookie хранит лишь служебные метки и идентификаторы сессии.'
        }
      ]
    },
    {
      id: 'l1_fork',
      questionRu: 'Что в IT означает «fork»?',
      termEn: 'fork',
      termPronunciationRu: '[форк]',
      options: [
        {
          textEn: 'Independent code copy',
          textRu: 'Независимая копия кода',
          pronunciationRu: '[индипе́ндент ко́уд ко́пи]',
          type: 'correct',
          explanationRu: 'Форк — это создание собственной независимой копии репозитория (например, на GitHub), чтобы развивать проект отдельно или предложить правки.'
        },
        {
          textEn: 'Eating utensil',
          textRu: 'Столовая вилка',
          pronunciationRu: '[и́тинг юте́нсил]',
          type: 'literal',
          explanationRu: 'Буквально fork — это вилка или развилка дороги. Метафора развилки хорошо передаёт расхождение проекта на две ветви.'
        },
        {
          textEn: 'Server reboot',
          textRu: 'Перезагрузка сервера',
          pronunciationRu: '[сё́рвер рибу́т]',
          type: 'trap',
          explanationRu: 'Перезагрузка сервера называется reboot или restart, а fork относится к копированию проекта или разветвлению процесса.'
        }
      ]
    },
    {
      id: 'l1_patch',
      questionRu: 'Что в IT означает «patch»?',
      termEn: 'patch',
      termPronunciationRu: '[пэтч]',
      options: [
        {
          textEn: 'Quick code fix',
          textRu: 'Быстрое исправление кода',
          pronunciationRu: '[квик ко́уд фикс]',
          type: 'correct',
          explanationRu: 'Патч — это небольшое обновление кода, которое точечно исправляет баг или закрывает уязвимость без полной переделки программы.'
        },
        {
          textEn: 'Piece of fabric',
          textRu: 'Лоскут ткани',
          pronunciationRu: '[пис ов фэ́брик]',
          type: 'literal',
          explanationRu: 'В обычном языке patch — это заплатка на одежде или пластырь. В программировании «заплатка» закрывает дыру в коде.'
        },
        {
          textEn: 'Full system reinstall',
          textRu: 'Полная переустановка системы',
          pronunciationRu: '[фул си́стем риинсто́л]',
          type: 'trap',
          explanationRu: 'Патч не переустанавливает систему целиком — наоборот, он меняет только нужный фрагмент программы.'
        }
      ]
    },
    {
      id: 'l1_branch',
      questionRu: 'Что в IT означает «branch»?',
      termEn: 'branch',
      termPronunciationRu: '[бранч]',
      options: [
        {
          textEn: 'Parallel version of code',
          textRu: 'Параллельная ветка кода',
          pronunciationRu: '[пэ́рэлэл вё́ржн ов ко́уд]',
          type: 'correct',
          explanationRu: 'В Git ветка (branch) — это изолированная линия разработки, где можно писать новую фичу или чинить баг, не ломая основной код.'
        },
        {
          textEn: 'Tree limb',
          textRu: 'Ветка дерева',
          pronunciationRu: '[три лим]',
          type: 'literal',
          explanationRu: 'Буквально branch — это ветка дерева или филиал компании. В системах контроля версий история коммитов напоминает дерево с ветвями.'
        },
        {
          textEn: 'External plugin',
          textRu: 'Внешний плагин',
          pronunciationRu: '[икстё́рнал пла́гин]',
          type: 'trap',
          explanationRu: 'Внешнее расширение называют plugin или extension, а branch — это именно ветка истории изменений в коде.'
        }
      ]
    },
    {
      id: 'l1_daemon',
      questionRu: 'Что в IT означает «daemon»?',
      termEn: 'daemon',
      termPronunciationRu: '[ди́мон]',
      options: [
        {
          textEn: 'Background system process',
          textRu: 'Фоновый системный процесс',
          pronunciationRu: '[бэ́кграунд си́стем про́усес]',
          type: 'correct',
          explanationRu: 'Демон — это служебная программа, которая незаметно работает в фоне (например, веб-сервер или планировщик задач) без прямого участия пользователя.'
        },
        {
          textEn: 'Evil spirit',
          textRu: 'Злой дух',
          pronunciationRu: '[и́вил спи́рит]',
          type: 'literal',
          explanationRu: 'В бытовом смысле daemon — это дух или демон из мифологии. В IT термин вдохновлён «демоном Максвелла» из физики, незаметно сортирующим молекулы.'
        },
        {
          textEn: 'Malware scanner',
          textRu: 'Антивирусный сканер',
          pronunciationRu: '[мэ́лвеа скэ́нер]',
          type: 'trap',
          explanationRu: 'Демон не обязательно связан с вирусами или их поиском — это любой фоновый процесс операционной системы.'
        }
      ]
    },
    {
      id: 'l1_sandbox',
      questionRu: 'Что в IT означает «sandbox»?',
      termEn: 'sandbox',
      termPronunciationRu: '[сэ́ндбокс]',
      options: [
        {
          textEn: 'Isolated test environment',
          textRu: 'Изолированная тестовая среда',
          pronunciationRu: '[а́йсолейтид тест инва́йронмент]',
          type: 'correct',
          explanationRu: 'Песочница — это безопасная изолированная среда, где можно тестировать код, платежи или подозрительные файлы без риска для боевой системы.'
        },
        {
          textEn: 'Kids play area',
          textRu: 'Детская песочница',
          pronunciationRu: '[кидз плей э́риа]',
          type: 'literal',
          explanationRu: 'В обычной речи sandbox — это детская песочница во дворе, где можно свободно играть и ломать куличики без вреда для окружающих.'
        },
        {
          textEn: 'Cloud storage bucket',
          textRu: 'Облачное хранилище файлов',
          pronunciationRu: '[кла́уд сто́ридж ба́кит]',
          type: 'trap',
          explanationRu: 'Облачное хранилище служит для хранения файлов, а sandbox — это именно изолированная площадка для экспериментов и тестов.'
        }
      ]
    },
    {
      id: 'l1_token',
      questionRu: 'Что в IT означает «token»?',
      termEn: 'token',
      termPronunciationRu: '[то́укен]',
      options: [
        {
          textEn: 'Digital access key',
          textRu: 'Цифровой ключ доступа',
          pronunciationRu: '[ди́джитал э́ксес ки]',
          type: 'correct',
          explanationRu: 'Токен — это специальная строка-пропуск, которая подтверждает права пользователя или приложения при обращении к API и серверам.'
        },
        {
          textEn: 'Subway coin',
          textRu: 'Жетон для метро',
          pronunciationRu: '[са́бвей койн]',
          type: 'literal',
          explanationRu: 'В бытовом английском token — это жетон для метро, игрового автомата или памятный знак.'
        },
        {
          textEn: 'Backup folder',
          textRu: 'Папка резервных копий',
          pronunciationRu: '[бэ́кап фо́улдер]',
          type: 'trap',
          explanationRu: 'Папка с резервными копиями не называется токеном — токен нужен для авторизации, сессий или разбора текста на единицы.'
        }
      ]
    },
    {
      id: 'l1_stack',
      questionRu: 'Что в IT означает «stack»?',
      termEn: 'stack',
      termPronunciationRu: '[стэк]',
      options: [
        {
          textEn: 'Set of project technologies',
          textRu: 'Набор технологий проекта',
          pronunciationRu: '[сет ов про́джект текно́лоджиз]',
          type: 'correct',
          explanationRu: 'Стек (tech stack) — это набор языков, фреймворков и баз данных, на которых построен проект. Также в алгоритмах это структура данных LIFO.'
        },
        {
          textEn: 'Neat pile of objects',
          textRu: 'Аккуратная стопка вещей',
          pronunciationRu: '[нит па́йл ов о́бджектс]',
          type: 'literal',
          explanationRu: 'В обычном языке stack — это аккуратная стопка книг, бумаг или тарелок, сложенных друг на друга.'
        },
        {
          textEn: 'Internet speed limit',
          textRu: 'Ограничение скорости сети',
          pronunciationRu: '[и́нтернет спид ли́мит]',
          type: 'trap',
          explanationRu: 'Ограничение скорости сети называют throttling или bandwidth limit, но никак не stack.'
        }
      ]
    },
    {
      id: 'l1_thread',
      questionRu: 'Что в IT означает «thread»?',
      termEn: 'thread',
      termPronunciationRu: '[срэд]',
      options: [
        {
          textEn: 'Single execution stream',
          textRu: 'Отдельный поток выполнения',
          pronunciationRu: '[сингл эксекью́шн стрим]',
          type: 'correct',
          explanationRu: 'Поток (thread) — это отдельная линия выполнения инструкций внутри процесса. Многопоточность позволяет программе делать несколько дел параллельно.'
        },
        {
          textEn: 'Thin sewing string',
          textRu: 'Тонкая нить для шитья',
          pronunciationRu: '[син со́уинг стринг]',
          type: 'literal',
          explanationRu: 'Буквально thread — это тонкая нить для шитья. В IT слово описывает непрерывную «нить» выполнения программы (или ветку ответов в чате).'
        },
        {
          textEn: 'Encrypted VPN tunnel',
          textRu: 'Зашифрованный VPN-туннель',
          pronunciationRu: '[инкри́птид ви-пи-э́н та́нэл]',
          type: 'trap',
          explanationRu: 'Зашифрованный сетевой канал называют tunnel или VPN, а thread относится к потокам выполнения в процессоре.'
        }
      ]
    }
  ];
})(window);
