(function (global) {
  'use strict';

  global.DevTalkRawData = global.DevTalkRawData || {};

  global.DevTalkRawData.level2_verbs = [
    {
      id: 'l2v_ship',
      questionRu: 'Что в IT означает глагол «ship»?',
      termEn: 'ship',
      termPronunciationRu: '[шип]',
      options: [
        {
          textEn: 'Release to users',
          textRu: 'Выпустить для пользователей',
          pronunciationRu: '[рили́с ту ю́зерз]',
          type: 'correct',
          explanationRu: '«Зашипить» фичу или продукт — значит довести задачу до конца и выпустить её в продакшн, чтобы ею могли пользоваться реальные люди.'
        },
        {
          textEn: 'Send cargo by sea',
          textRu: 'Отправить груз по морю',
          pronunciationRu: '[сенд ка́рго бай си]',
          type: 'literal',
          explanationRu: 'В обычном английском to ship — отправлять посылку или груз (исторически — на корабле).'
        },
        {
          textEn: 'Delete old files',
          textRu: 'Удалить старые файлы',
          pronunciationRu: '[дили́т о́улд файлз]',
          type: 'trap',
          explanationRu: 'Удаление файлов не связано со словом ship — наоборот, это про доставку готового результата пользователям.'
        }
      ]
    },
    {
      id: 'l2v_squash',
      questionRu: 'Что в Git означает глагол «squash»?',
      termEn: 'squash',
      termPronunciationRu: '[сквош]',
      options: [
        {
          textEn: 'Merge into one commit',
          textRu: 'Объединить в один коммит',
          pronunciationRu: '[мёрдж и́нту ван коми́т]',
          type: 'correct',
          explanationRu: 'В Git squash «сплющивает» несколько мелких коммитов в один аккуратный перед слиянием. В разговорной речи также говорят squash a bug — «прихлопнуть баг».'
        },
        {
          textEn: 'Crush flat by pressing',
          textRu: 'Раздавить, расплющить',
          pronunciationRu: '[краш флэт бай пре́синг]',
          type: 'literal',
          explanationRu: 'В повседневном английском squash — раздавить или расплющить что-то (а ещё так называют тыкву и игру с ракеткой).'
        },
        {
          textEn: 'Cancel a release',
          textRu: 'Отменить релиз',
          pronunciationRu: '[кэ́нсел э рили́с]',
          type: 'trap',
          explanationRu: 'Отмену релиза называют abort или cancel, а squash объединяет коммиты или исправляет ошибку.'
        }
      ]
    },
    {
      id: 'l2v_deploy',
      questionRu: 'Что в IT означает глагол «deploy»?',
      termEn: 'deploy',
      termPronunciationRu: '[дипло́й]',
      options: [
        {
          textEn: 'Publish app to server',
          textRu: 'Выложить приложение на сервер',
          pronunciationRu: '[па́блиш эп ту сё́рвер]',
          type: 'correct',
          explanationRu: 'Задеплоить — значит развернуть новую версию сайта или сервиса на сервере, чтобы она заработала в сети.'
        },
        {
          textEn: 'Move troops into position',
          textRu: 'Развернуть войска на позиции',
          pronunciationRu: '[мув трупс и́нту пози́шн]',
          type: 'literal',
          explanationRu: 'Изначально deploy — военный термин: «развернуть войска» на боевой позиции.'
        },
        {
          textEn: 'Write unit tests',
          textRu: 'Написать модульные тесты',
          pronunciationRu: '[райт ю́нит тестс]',
          type: 'trap',
          explanationRu: 'Тесты обычно запускают до выкладки, а сам процесс выкладки кода на сервер называется deploy.'
        }
      ]
    },
    {
      id: 'l2v_push',
      questionRu: 'Что в Git означает глагол «push»?',
      termEn: 'push',
      termPronunciationRu: '[пуш]',
      options: [
        {
          textEn: 'Upload code to repository',
          textRu: 'Отправить код в репозиторий',
          pronunciationRu: '[апло́уд ко́уд ту рипо́зитори]',
          type: 'correct',
          explanationRu: 'Сделать push (запушить) — отправить свои локальные коммиты с компьютера в удалённый репозиторий, например на GitHub.'
        },
        {
          textEn: 'Press forward with force',
          textRu: 'Толкнуть вперёд с силой',
          pronunciationRu: '[прес фо́рвард виз форс]',
          type: 'literal',
          explanationRu: 'В обычной речи push — толкнуть дверь или нажать на кнопку.'
        },
        {
          textEn: 'Restart the database',
          textRu: 'Перезапустить базу данных',
          pronunciationRu: '[риста́рт зэ де́йтабейс]',
          type: 'trap',
          explanationRu: 'Команда git push не перезапускает базу данных — она лишь передаёт изменения кода на удалённый сервер.'
        }
      ]
    },
    {
      id: 'l2v_nuke',
      questionRu: 'Что в разговорном IT-сленге означает «nuke»?',
      termEn: 'nuke',
      termPronunciationRu: '[ньюк]',
      options: [
        {
          textEn: 'Completely wipe and reset',
          textRu: 'Полностью стереть и сбросить',
          pronunciationRu: '[компли́тли вайп энд рисе́т]',
          type: 'correct',
          explanationRu: '«Снести подчистую» — полностью удалить кэш, папку node_modules, базу данных или тестовое окружение, чтобы начать с чистого листа.'
        },
        {
          textEn: 'Strike with nuclear bomb',
          textRu: 'Нанести ядерный удар',
          pronunciationRu: '[страйк виз нью́клиар бомб]',
          type: 'literal',
          explanationRu: 'Буквально nuke — нанести ядерный удар (а в бытовом сленге США ещё и «разогреть еду в микроволновке»).'
        },
        {
          textEn: 'Compress log files',
          textRu: 'Сжать файлы логов',
          pronunciationRu: '[компре́с лог файлз]',
          type: 'trap',
          explanationRu: 'Сжатие файлов называют compress или archive, тогда как nuke означает безжалостное полное удаление.'
        }
      ]
    },
    {
      id: 'l2v_hardcode',
      questionRu: 'Что в разработке означает глагол «hardcode»?',
      termEn: 'hardcode',
      termPronunciationRu: '[хардко́уд]',
      options: [
        {
          textEn: 'Fix values directly in code',
          textRu: 'Жёстко вшить значения в код',
          pronunciationRu: '[фикс вэ́льюз дайре́ктли ин ко́уд]',
          type: 'correct',
          explanationRu: 'Захардкодить — вписать конкретные данные (пароли, URL, числа) прямо в исходный код вместо вынесения их в настройки или переменные окружения.'
        },
        {
          textEn: 'Write very difficult code',
          textRu: 'Написать очень сложный код',
          pronunciationRu: '[райт ве́ри ди́фикалт ко́уд]',
          type: 'literal',
          explanationRu: 'Если переводить по частям (hard + code), кажется, что речь о «сложном коде». На деле hard здесь означает «жёстко закреплённый».'
        },
        {
          textEn: 'Encrypt source files',
          textRu: 'Зашифровать исходные файлы',
          pronunciationRu: '[инкри́пт сорс файлз]',
          type: 'trap',
          explanationRu: 'Хардкод не защищает данные — наоборот, вшитые в код секреты и ключи считаются серьёзной ошибкой безопасности.'
        }
      ]
    },
    {
      id: 'l2v_deprecate',
      questionRu: 'Что в IT означает глагол «deprecate»?',
      termEn: 'deprecate',
      termPronunciationRu: '[де́прикейт]',
      options: [
        {
          textEn: 'Mark feature as outdated',
          textRu: 'Пометить функцию как устаревшую',
          pronunciationRu: '[марк фи́чер эз аутде́йтид]',
          type: 'correct',
          explanationRu: 'Объявить функцию или метод устаревшими: они пока работают, но использовать их не рекомендуется — в будущих версиях их удалят.'
        },
        {
          textEn: 'Express strong disapproval',
          textRu: 'Выразить сильное неодобрение',
          pronunciationRu: '[икспре́с стронг дисапру́вал]',
          type: 'literal',
          explanationRu: 'В литературном английском deprecate означает «осуждать» или «выражать неодобрение».'
        },
        {
          textEn: 'Copy data twice',
          textRu: 'Скопировать данные дважды',
          pronunciationRu: '[ко́пи де́йта твайс]',
          type: 'trap',
          explanationRu: 'Ловушка из-за созвучия со словом duplicate («дублировать»). Deprecate значит «пометить как устаревшее», а не копировать.'
        }
      ]
    },
    {
      id: 'l2v_refactor',
      questionRu: 'Что в программировании означает «refactor»?',
      termEn: 'refactor',
      termPronunciationRu: '[рифэ́ктор]',
      options: [
        {
          textEn: 'Clean up code structure',
          textRu: 'Улучшить структуру кода',
          pronunciationRu: '[клин ап ко́уд стра́кчер]',
          type: 'correct',
          explanationRu: 'Рефакторить — улучшать читаемость и архитектуру кода без изменения того, как программа работает для пользователя.'
        },
        {
          textEn: 'Recalculate math factors',
          textRu: 'Пересчитать математические множители',
          pronunciationRu: '[рикэ́лкьюлейт мэс фэ́кторз]',
          type: 'literal',
          explanationRu: 'В математике factoring — разложение на множители. Отсюда и образ «переразложить код на более чистые части».'
        },
        {
          textEn: 'Redesign app colors',
          textRu: 'Перекрасить интерфейс приложения',
          pronunciationRu: '[ридаза́йн эп ка́лерз]',
          type: 'trap',
          explanationRu: 'Смена визуального стиля — это редизайн (redesign). Рефакторинг меняет внутреннее устройство кода, а не внешний вид.'
        }
      ]
    },
    {
      id: 'l2v_ping',
      questionRu: 'Что имеет в виду коллега, когда говорит: «I will ping you later»?',
      termEn: 'ping',
      termPronunciationRu: '[пинг]',
      options: [
        {
          textEn: 'Send a quick message',
          textRu: 'Написать короткое сообщение',
          pronunciationRu: '[сенд э квик ме́сидж]',
          type: 'correct',
          explanationRu: '«Пингануть» коллегу в Slack или Telegram — значит быстро написать, напомнить о задаче или проверить, на связи ли человек.'
        },
        {
          textEn: 'Make a ringing sound',
          textRu: 'Издать звонкий звук',
          pronunciationRu: '[мейк э ри́нгинг са́унд]',
          type: 'literal',
          explanationRu: 'Буквально ping — короткий звонкий звук (как сигнал сонара или удар мячика для пинг-понга).'
        },
        {
          textEn: 'Block your account',
          textRu: 'Заблокировать твой аккаунт',
          pronunciationRu: '[блок йор эка́унт]',
          type: 'trap',
          explanationRu: 'Пинг — это дружелюбное короткое касание или проверка связи, а не блокировка.'
        }
      ]
    },
    {
      id: 'l2v_rollback',
      questionRu: 'Что в IT означает глагол «rollback»?',
      termEn: 'rollback',
      termPronunciationRu: '[ро́улбэк]',
      options: [
        {
          textEn: 'Revert to previous version',
          textRu: 'Откатить к прошлой версии',
          pronunciationRu: '[ривё́рт ту при́виэс вё́ржн]',
          type: 'correct',
          explanationRu: 'Откатить обновление или транзакцию базы данных к предыдущему стабильному состоянию, если после релиза что-то сломалось.'
        },
        {
          textEn: 'Roll backward physically',
          textRu: 'Откатиться назад физически',
          pronunciationRu: '[ро́ул бэ́квард фи́зикали]',
          type: 'literal',
          explanationRu: 'Буквально roll back — откатиться назад (например, о мяче, автомобиле или ковре).'
        },
        {
          textEn: 'Speed up page loading',
          textRu: 'Ускорить загрузку страницы',
          pronunciationRu: '[спид ап пейдж ло́удинг]',
          type: 'trap',
          explanationRu: 'Ускорение загрузки — это оптимизация (optimize). Rollback всегда означает возврат назад к прошлой версии.'
        }
      ]
    }
  ];
})(window);
