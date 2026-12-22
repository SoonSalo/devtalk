(function (global) {
  'use strict';

  global.DevTalkRawData = global.DevTalkRawData || {};

  global.DevTalkRawData.level2_phrases = [
    {
      id: 'l2p_squash_bug_branch',
      questionRu: 'Что имеет в виду тимлид: «Squash this bug in a new branch»?',
      termEn: 'Squash this bug in a new branch',
      termPronunciationRu: '[сквош зис баг ин э нью бранч]',
      options: [
        {
          textEn: 'Fix the error separately',
          textRu: 'Исправить ошибку в отдельной ветке',
          pronunciationRu: '[фикс зи э́рор се́паретли]',
          type: 'correct',
          explanationRu: 'Тимлид просит исправить ошибку в отдельной Git-ветке, чтобы не сломать основной код проекта.'
        },
        {
          textEn: 'Crush an insect on a tree',
          textRu: 'Раздавить жука на ветке дерева',
          pronunciationRu: '[краш эн и́нсект он э три]',
          type: 'literal',
          explanationRu: 'Буквальный перевод: «раздави этого жука на новой ветке дерева». Так звучат слова squash, bug и branch вне IT.'
        },
        {
          textEn: 'Delete the whole project',
          textRu: 'Удалить весь проект целиком',
          pronunciationRu: '[дили́т зэ хо́ул про́джект]',
          type: 'trap',
          explanationRu: 'Речь идёт об аккуратном точечном исправлении ошибки, а не об удалении репозитория.'
        }
      ]
    },
    {
      id: 'l2p_ship_to_prod',
      questionRu: 'Что означает реплика в командном чате: «Ship it to prod»?',
      termEn: 'Ship it to prod',
      termPronunciationRu: '[шип ит ту прод]',
      options: [
        {
          textEn: 'Release to live users',
          textRu: 'Выкатить в релиз для пользователей',
          pronunciationRu: '[рили́с ту лайв ю́зерз]',
          type: 'correct',
          explanationRu: 'Код проверен и готов — пора выкатывать обновление на боевой сервер (production), где его увидят все пользователи.'
        },
        {
          textEn: 'Mail cargo to a factory',
          textRu: 'Отправить груз на завод',
          pronunciationRu: '[мейл ка́рго ту э фэ́ктори]',
          type: 'literal',
          explanationRu: 'Если читать буквально: «отправь это грузом на производство». В IT prod — сокращение от production-сервера.'
        },
        {
          textEn: 'Save as a rough draft',
          textRu: 'Сохранить как черновик',
          pronunciationRu: '[сейв эз э раф драфт]',
          type: 'trap',
          explanationRu: 'Черновик в работе называют WIP или draft, а «ship it to prod» — это финальный запуск.'
        }
      ]
    },
    {
      id: 'l2p_nuke_cookies',
      questionRu: 'Что советует тестировщик: «Nuke the cookies and refresh»?',
      termEn: 'Nuke the cookies and refresh',
      termPronunciationRu: '[ньюк зэ ку́киз энд рифре́ш]',
      options: [
        {
          textEn: 'Clear browser data and reload',
          textRu: 'Очистить куки и обновить страницу',
          pronunciationRu: '[кли́а бра́узер де́йта энд рило́уд]',
          type: 'correct',
          explanationRu: 'Полностью очистите cookie-файлы сайта в браузере и обновите страницу, чтобы сбросить старую сессию.'
        },
        {
          textEn: 'Destroy snacks and cool down',
          textRu: 'Уничтожить печенье и освежиться',
          pronunciationRu: '[дистро́й снэкс энд кул да́ун]',
          type: 'literal',
          explanationRu: 'Буквально фраза звучит комично: «взорви печенье и освежись».'
        },
        {
          textEn: 'Reinstall the web browser',
          textRu: 'Переустановить веб-браузер',
          pronunciationRu: '[риинсто́л зэ веб бра́узер]',
          type: 'trap',
          explanationRu: 'Переустанавливать браузер не нужно — достаточно очистить его сохранённые cookie.'
        }
      ]
    },
    {
      id: 'l2p_push_patch',
      questionRu: 'Что просит коллега: «Push a quick patch before release»?',
      termEn: 'Push a quick patch',
      termPronunciationRu: '[пуш э квик пэтч]',
      options: [
        {
          textEn: 'Upload an urgent code fix',
          textRu: 'Загрузить срочное исправление кода',
          pronunciationRu: '[апло́уд эн ё́рджент ко́уд фикс]',
          type: 'correct',
          explanationRu: 'Нужно срочно отправить небольшой исправляющий коммит в репозиторий (git push), чтобы закрыть проблему до релиза.'
        },
        {
          textEn: 'Press a small cloth piece',
          textRu: 'Прижать маленький лоскут ткани',
          pronunciationRu: '[прес э смол клос пис]',
          type: 'literal',
          explanationRu: 'Дословно push — «толкать», а patch — «заплатка из ткани». Вместе они образуют типичную рабочую просьбу разработчика.'
        },
        {
          textEn: 'Pause all server updates',
          textRu: 'Приостановить все обновления сервера',
          pronunciationRu: '[поз ол сё́рвер апде́йтс]',
          type: 'trap',
          explanationRu: 'Наоборот, коллега просит быстро внести и отправить правку, а не замораживать обновления.'
        }
      ]
    },
    {
      id: 'l2p_test_sandbox',
      questionRu: 'Что означает совет коллеги: «Test it in the sandbox»?',
      termEn: 'Test it in the sandbox',
      termPronunciationRu: '[тест ит ин зэ сэ́ндбокс]',
      options: [
        {
          textEn: 'Try in an isolated environment',
          textRu: 'Проверить в изолированной среде',
          pronunciationRu: '[трай ин эн а́йсолейтид инва́йронмент]',
          type: 'correct',
          explanationRu: 'Проверь оплату или новую функцию в тестовой «песочнице», где используются учебные данные и нельзя списать реальные деньги.'
        },
        {
          textEn: 'Check it in kids sand',
          textRu: 'Проверить в детском песке',
          pronunciationRu: '[чек ит ин кидз сэнд]',
          type: 'literal',
          explanationRu: 'В буквальном переводе речь идёт о проверке чего-то в детской песочнице во дворе.'
        },
        {
          textEn: 'Run it on users phones',
          textRu: 'Запустить на телефонах пользователей',
          pronunciationRu: '[ран ит он ю́зерз фо́унз]',
          type: 'trap',
          explanationRu: 'Запуск на устройствах реальных пользователей — это уже продакшн, полная противоположность песочнице.'
        }
      ]
    },
    {
      id: 'l2p_fork_repo',
      questionRu: 'Что предлагает инструкция на GitHub: «Fork the repo first»?',
      termEn: 'Fork the repo first',
      termPronunciationRu: '[форк зэ ри́по фёрст]',
      options: [
        {
          textEn: 'Copy project to your account',
          textRu: 'Скопировать проект в свой аккаунт',
          pronunciationRu: '[ко́пи про́джект ту йор эка́унт]',
          type: 'correct',
          explanationRu: 'Сначала сделай собственную копию (форк) репозитория в своём профиле, чтобы безопасно вносить туда изменения.'
        },
        {
          textEn: 'Pick up the item with a fork',
          textRu: 'Подцепить предмет вилкой',
          pronunciationRu: '[пик ап зи а́йтем виз э форк]',
          type: 'literal',
          explanationRu: 'В обычном языке fork ассоциируется со столовой вилкой, а repo — сокращение от repository (хранилище кода).'
        },
        {
          textEn: 'Lock project from editing',
          textRu: 'Заблокировать проект от правок',
          pronunciationRu: '[лок про́джект фром э́дитинг]',
          type: 'trap',
          explanationRu: 'Форк не закрывает чужой проект — он создаёт вашу личную копию, открытую для ваших правок.'
        }
      ]
    },
    {
      id: 'l2p_hardcode_token',
      questionRu: 'О чём предупреждает ревьюер: «Never hardcode your token»?',
      termEn: 'Never hardcode your token',
      termPronunciationRu: '[не́вер хардко́уд йор то́укен]',
      options: [
        {
          textEn: 'Keep access keys out of code',
          textRu: 'Не хранить ключи доступа в коде',
          pronunciationRu: '[кип э́ксес киз а́ут ов ко́уд]',
          type: 'correct',
          explanationRu: 'Никогда не вставляй секретные ключи доступа (токены) прямо в файлы кода — храни их в переменных окружения (.env), иначе их украдут из Git.'
        },
        {
          textEn: 'Do not bury subway coins',
          textRu: 'Не прятать жетоны метро',
          pronunciationRu: '[ду нот бе́ри са́бвей койнз]',
          type: 'literal',
          explanationRu: 'Буквально token — это жетон, но здесь имеется в виду цифровой ключ авторизации.'
        },
        {
          textEn: 'Never rename user passwords',
          textRu: 'Никогда не менять пароли пользователей',
          pronunciationRu: '[не́вер рине́йм ю́зер па́свордз]',
          type: 'trap',
          explanationRu: 'Предупреждение касается не смены имён, а утечки секретных ключей внутри исходного кода.'
        }
      ]
    },
    {
      id: 'l2p_restart_daemon',
      questionRu: 'Что пишет DevOps-инженер: «Restart the background daemon»?',
      termEn: 'Restart the background daemon',
      termPronunciationRu: '[риста́рт зэ бэ́кграунд ди́мон]',
      options: [
        {
          textEn: 'Reboot the hidden system service',
          textRu: 'Перезапустить фоновую службу системы',
          pronunciationRu: '[рибу́т зэ хи́дн си́стем сё́рвис]',
          type: 'correct',
          explanationRu: 'Нужно перезапустить фоновую системную службу на сервере (например, Docker-демон или веб-сервер), которая зависла или обновила конфиг.'
        },
        {
          textEn: 'Wake up an evil spirit',
          textRu: 'Разбудить злого духа',
          pronunciationRu: '[вейк ап эн и́вил спи́рит]',
          type: 'literal',
          explanationRu: 'В буквальном переводе фраза звучит как заклинание про «перезапуск фонового демона».'
        },
        {
          textEn: 'Run an antivirus scan',
          textRu: 'Запустить антивирусную проверку',
          pronunciationRu: '[ран эн энтива́йрус скэн]',
          type: 'trap',
          explanationRu: 'Слово daemon пугает новичков, но это обычная полезная фоновая программа, а не вирус.'
        }
      ]
    },
    {
      id: 'l2p_block_thread',
      questionRu: 'Что означает замечание: «Do not block the main thread»?',
      termEn: 'Do not block the main thread',
      termPronunciationRu: '[ду нот блок зэ мейн срэд]',
      options: [
        {
          textEn: 'Avoid freezing core execution',
          textRu: 'Не тормозить главный поток программы',
          pronunciationRu: '[эво́йд фри́зинг кор эксекью́шн]',
          type: 'correct',
          explanationRu: 'Не запускай тяжёлые синхронные вычисления в главном потоке — иначе интерфейс приложения «зависнет» и перестанет реагировать на клики.'
        },
        {
          textEn: 'Do not tangle sewing string',
          textRu: 'Не путать швейную нить',
          pronunciationRu: '[ду нот тэ́нгл со́уинг стринг]',
          type: 'literal',
          explanationRu: 'Дословно thread — «нить для шитья», поэтому без контекста фраза звучит как совет швее.'
        },
        {
          textEn: 'Keep the group chat open',
          textRu: 'Держать общий чат открытым',
          pronunciationRu: '[кип зэ груп чэт о́упен]',
          type: 'trap',
          explanationRu: 'Хотя ветку в мессенджере тоже называют thread, выражение «main thread» в разработке относится к главному потоку программы.'
        }
      ]
    },
    {
      id: 'l2p_refactor_stack',
      questionRu: 'Что имеет в виду архитектор: «Refactor the legacy stack»?',
      termEn: 'Refactor the legacy stack',
      termPronunciationRu: '[рифэ́ктор зэ ле́гаси стэк]',
      options: [
        {
          textEn: 'Clean up outdated tech base',
          textRu: 'Переработать устаревший стек технологий',
          pronunciationRu: '[клин ап аутде́йтид тек бейс]',
          type: 'correct',
          explanationRu: 'Нужно переработать и осовременить устаревший набор технологий и старый код (legacy), на котором работает проект.'
        },
        {
          textEn: 'Recalculate an old pile',
          textRu: 'Пересчитать старую стопку',
          pronunciationRu: '[рикэ́лкьюлейт эн о́улд па́йл]',
          type: 'literal',
          explanationRu: 'Если переводить по словарю: refactor — пересчитать множители, legacy — наследство, stack — стопка вещей.'
        },
        {
          textEn: 'Delete all cloud backups',
          textRu: 'Удалить все облачные бэкапы',
          pronunciationRu: '[дили́т ол кла́уд бэ́капс]',
          type: 'trap',
          explanationRu: 'Рефакторинг стека улучшает и обновляет архитектуру, а не уничтожает резервные копии.'
        }
      ]
    }
  ];
})(window);
