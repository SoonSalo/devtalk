(function (global) {
  'use strict';

  global.DevTalkRawData = global.DevTalkRawData || {};

  global.DevTalkRawData.level3_acronyms = [
    {
      id: 'l3a_lgtm',
      questionRu: 'Что означает комментарий «LGTM» на GitHub?',
      termEn: 'LGTM',
      termPronunciationRu: '[эл-джи-ти-э́м]',
      options: [
        {
          textEn: 'Looks good to me',
          textRu: 'Выглядит отлично',
          pronunciationRu: '[лукс гуд ту ми]',
          type: 'correct',
          explanationRu: '«Выглядит отлично» — стандартный короткий ответ ревьюера, означающий, что код проверен и его можно сливать в основную ветку.'
        },
        {
          textEn: 'Lets get this money',
          textRu: 'Погнали зарабатывать деньги',
          pronunciationRu: '[летс гет зис ма́ни]',
          type: 'literal',
          explanationRu: 'Частая шутливая и мемная бытовая расшифровка аббревиатуры, не имеющая отношения к код-ревью.'
        },
        {
          textEn: 'Login gateway timeout',
          textRu: 'Таймаут шлюза авторизации',
          pronunciationRu: '[ло́гин ге́йтвей та́ймаут]',
          type: 'trap',
          explanationRu: 'Это не код сетевой ошибки, а одобрение изменений от коллеги.'
        }
      ]
    },
    {
      id: 'l3a_wip',
      questionRu: 'Что означает пометка «WIP» в заголовке задачи или ветки?',
      termEn: 'WIP',
      termPronunciationRu: '[вип / дабл-ю-ай-пи́]',
      options: [
        {
          textEn: 'Work in progress',
          textRu: 'В процессе работы',
          pronunciationRu: '[вёрк ин про́угрес]',
          type: 'correct',
          explanationRu: '«В работе» — задача или Pull Request ещё не завершены, автор выложил промежуточный результат и просит пока не сливать код.'
        },
        {
          textEn: 'Very important person',
          textRu: 'Очень важная персона',
          pronunciationRu: '[ве́ри импо́ртант пё́рсон]',
          type: 'literal',
          explanationRu: 'Частая бытовая путаница с похожей по звучанию аббревиатурой VIP (очень важная персона).'
        },
        {
          textEn: 'Web interface protocol',
          textRu: 'Протокол веб-интерфейса',
          pronunciationRu: '[веб и́нтерфейс про́токол]',
          type: 'trap',
          explanationRu: 'WIP — это статус незавершённой работы в Jira или GitHub, а не сетевой протокол.'
        }
      ]
    },
    {
      id: 'l3a_dry',
      questionRu: 'Что означает принцип разработки «DRY»?',
      termEn: 'DRY',
      termPronunciationRu: '[драй]',
      options: [
        {
          textEn: 'Do not repeat yourself',
          textRu: 'Не повторяйся в коде',
          pronunciationRu: '[ду нот рипи́т йорсе́лф]',
          type: 'correct',
          explanationRu: '«Не повторяйся» — базовый принцип чистого кода: не копируй одну и ту же логику в разные места, выноси её в общую функцию.'
        },
        {
          textEn: 'Completely free of water',
          textRu: 'Полностью сухой, без воды',
          pronunciationRu: '[компли́тли фри ов во́тер]',
          type: 'literal',
          explanationRu: 'В обычном английском dry — «сухой». В программировании это акроним (а ещё так в шутку называют «сухой» лаконичный код без воды).'
        },
        {
          textEn: 'Daily release yield',
          textRu: 'Ежедневный объём релизов',
          pronunciationRu: '[де́йли рили́с йилд]',
          type: 'trap',
          explanationRu: 'Такой метрики не существует — DRY всегда расшифровывается как Don’t Repeat Yourself.'
        }
      ]
    },
    {
      id: 'l3a_eta',
      questionRu: 'Что спрашивает менеджер в Slack: «What is the ETA?»',
      termEn: 'ETA',
      termPronunciationRu: '[и-ти-э́й]',
      options: [
        {
          textEn: 'Estimated completion time',
          textRu: 'Ожидаемое время готовности',
          pronunciationRu: '[э́стимейтид компли́шн тайм]',
          type: 'correct',
          explanationRu: '«Когда примерно будет готово?» — запрос примерного срока завершения задачи, фикса бага или выкладки релиза.'
        },
        {
          textEn: 'Plane landing schedule',
          textRu: 'Расписание прилёта самолёта',
          pronunciationRu: '[плейн лэ́ндинг ске́джул]',
          type: 'literal',
          explanationRu: 'Буквально Estimated Time of Arrival — расчётное время прибытия самолёта, поезда или курьера.'
        },
        {
          textEn: 'Error tracking assistant',
          textRu: 'Помощник отслеживания ошибок',
          pronunciationRu: '[э́рор трэ́кинг эси́стант]',
          type: 'trap',
          explanationRu: 'ETA — не название программы для ошибок, а вопрос о сроках выполнения.'
        }
      ]
    },
    {
      id: 'l3a_pr',
      questionRu: 'Что в разработке означает аббревиатура «PR»?',
      termEn: 'PR',
      termPronunciationRu: '[пи-а́р]',
      options: [
        {
          textEn: 'Pull request for review',
          textRu: 'Запрос на слияние и ревью кода',
          pronunciationRu: '[пул рикве́ст фор ривью́]',
          type: 'correct',
          explanationRu: 'Pull Request — запрос на добавление ваших изменений из отдельной ветки в основной код проекта с предварительной проверкой коллегами.'
        },
        {
          textEn: 'Public relations marketing',
          textRu: 'Пиар и связи с общественностью',
          pronunciationRu: '[па́блик риле́йшнз ма́ркетинг]',
          type: 'literal',
          explanationRu: 'В бизнесе и обычной речи PR — это пиар, связи с общественностью и продвижение бренда.'
        },
        {
          textEn: 'Production server restart',
          textRu: 'Перезапуск боевого сервера',
          pronunciationRu: '[прода́кшн сё́рвер риста́рт]',
          type: 'trap',
          explanationRu: 'Речь идёт об отправке кода на ревью в GitHub, а не о перезагрузке сервера.'
        }
      ]
    },
    {
      id: 'l3a_tbd',
      questionRu: 'Что означает пометка «TBD» в спецификации или Jira?',
      termEn: 'TBD',
      termPronunciationRu: '[ти-би-ди́]',
      options: [
        {
          textEn: 'To be decided later',
          textRu: 'Будет определено позже',
          pronunciationRu: '[ту би диса́йдид ле́йтер]',
          type: 'correct',
          explanationRu: 'To Be Determined / Decided — «будет определено позже». Так помечают пункты ТЗ или даты, по которым ещё нет финального решения.'
        },
        {
          textEn: 'To be delivered soon',
          textRu: 'Скоро будет доставлено',
          pronunciationRu: '[ту би дили́верд сун]',
          type: 'literal',
          explanationRu: 'Распространённая ошибочная расшифровка по аналогии с доставкой посылок — на деле D здесь значит Determined или Decided.'
        },
        {
          textEn: 'Technical bug database',
          textRu: 'Техническая база багов',
          pronunciationRu: '[те́кникал баг де́йтабейс]',
          type: 'trap',
          explanationRu: 'TBD — это статус «пока не решено», а не база данных с ошибками.'
        }
      ]
    },
    {
      id: 'l3a_mvp',
      questionRu: 'Что в IT-продуктах означает аббревиатура «MVP»?',
      termEn: 'MVP',
      termPronunciationRu: '[эм-ви-пи́]',
      options: [
        {
          textEn: 'Minimum viable product',
          textRu: 'Минимально жизнеспособный продукт',
          pronunciationRu: '[ми́нимум ва́ябл про́дакт]',
          type: 'correct',
          explanationRu: 'Минимально жизнеспособный продукт — самая первая рабочая версия с базовыми функциями, чтобы быстро проверить идею на пользователях.'
        },
        {
          textEn: 'Most valuable sports player',
          textRu: 'Самый ценный игрок в спорте',
          pronunciationRu: '[мо́уст вэ́льюабл спортс пле́йер]',
          type: 'literal',
          explanationRu: 'В спорте и играх MVP — самый ценный игрок матча или сезона.'
        },
        {
          textEn: 'Main virtual processor',
          textRu: 'Главный виртуальный процессор',
          pronunciationRu: '[мейн вё́рчуал про́усесор]',
          type: 'trap',
          explanationRu: 'Процессор обозначают CPU или vCPU, а MVP — ключевой термин из запуска IT-стартапов.'
        }
      ]
    },
    {
      id: 'l3a_kiss',
      questionRu: 'Что означает инженерный принцип «KISS»?',
      termEn: 'KISS',
      termPronunciationRu: '[кис]',
      options: [
        {
          textEn: 'Keep it simple and clear',
          textRu: 'Делай просто и понятно',
          pronunciationRu: '[кип ит симпл энд кли́а]',
          type: 'correct',
          explanationRu: 'Keep It Simple, Stupid — принцип проектирования, который учит выбирать самое простое и понятное решение вместо переусложнённой архитектуры.'
        },
        {
          textEn: 'Touch gently with lips',
          textRu: 'Поцелуй',
          pronunciationRu: '[тач дже́нтли виз липс]',
          type: 'literal',
          explanationRu: 'В обычном английском kiss — «поцелуй». Инженеры выбрали запоминающееся слово, чтобы принцип легко врезался в память.'
        },
        {
          textEn: 'Key identity security system',
          textRu: 'Система безопасности ключей',
          pronunciationRu: '[ки айде́нтити секью́рити си́стем]',
          type: 'trap',
          explanationRu: 'Это не система безопасности, а знаменитое правило простоты кода.'
        }
      ]
    },
    {
      id: 'l3a_eod',
      questionRu: 'Что означает фраза коллеги: «I will finish this by EOD»?',
      termEn: 'EOD',
      termPronunciationRu: '[и-оу-ди́]',
      options: [
        {
          textEn: 'Before end of workday',
          textRu: 'До конца рабочего дня',
          pronunciationRu: '[бифо́р энд ов вё́ркдей]',
          type: 'correct',
          explanationRu: 'End Of Day — «до конца рабочего дня». Один из самых частых дедлайнов в переписке международных команд.'
        },
        {
          textEn: 'Every other day',
          textRu: 'Через день',
          pronunciationRu: '[э́ври а́зер дей]',
          type: 'literal',
          explanationRu: 'Частая бытовая ошибка при угадывании по первым буквам («через день»). В рабочей переписке EOD всегда означает конец дня.'
        },
        {
          textEn: 'End of database',
          textRu: 'Конец базы данных',
          pronunciationRu: '[энд ов де́йтабейс]',
          type: 'trap',
          explanationRu: 'Конец файла обозначают EOF (End of File), а EOD относится к рабочему графику.'
        }
      ]
    },
    {
      id: 'l3a_asap',
      questionRu: 'Что означает пометка «ASAP» в срочном сообщении?',
      termEn: 'ASAP',
      termPronunciationRu: '[эй-эс-эй-пи́ / аса́п]',
      options: [
        {
          textEn: 'As soon as possible',
          textRu: 'Как можно скорее',
          pronunciationRu: '[эз сун эз по́сибл]',
          type: 'correct',
          explanationRu: '«Как можно скорее» — сигнал высшего приоритета: задачу нужно взять в работу немедленно.'
        },
        {
          textEn: 'A simple action plan',
          textRu: 'Простой план действий',
          pronunciationRu: '[э симпл э́кшн плэн]',
          type: 'literal',
          explanationRu: 'Типичная попытка буквально расшифровать буквы без знания устойчивой английской фразы As Soon As Possible.'
        },
        {
          textEn: 'Automated server access point',
          textRu: 'Автоматическая точка доступа к серверу',
          pronunciationRu: '[о́томейтид сё́рвер э́ксес пойнт]',
          type: 'trap',
          explanationRu: 'ASAP не относится к настройкам серверов — это сокращение для обозначения максимальной срочности.'
        }
      ]
    }
  ];
})(window);
