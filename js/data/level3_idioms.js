(function (global) {
  'use strict';

  global.DevTalkRawData = global.DevTalkRawData || {};

  global.DevTalkRawData.level3_idioms = [
    {
      id: 'l3i_tech_debt',
      questionRu: 'Что в IT означает идиома «technical debt»?',
      termEn: 'technical debt',
      termPronunciationRu: '[те́кникал дэт]',
      options: [
        {
          textEn: 'Future cost of quick fixes',
          textRu: 'Будущая цена быстрых «костылей»',
          pronunciationRu: '[фью́чер кост ов квик фи́ксиз]',
          type: 'correct',
          explanationRu: '«Технический долг» — накопленные упрощения и «костыли», сделанные ради скорости. Потом приходится тратить ещё больше времени на их переделку.'
        },
        {
          textEn: 'Unpaid bill for hardware',
          textRu: 'Неоплаченный счёт за железо',
          pronunciationRu: '[анпе́йд бил фор ха́рдвеа]',
          type: 'literal',
          explanationRu: 'Буквально debt — денежный долг, но в разработке команда «занимает» время у будущего, а не деньги у банка.'
        },
        {
          textEn: 'Monthly cloud hosting fee',
          textRu: 'Ежемесячная плата за облако',
          pronunciationRu: '[ма́нсли кла́уд хо́устинг фи]',
          type: 'trap',
          explanationRu: 'Обычные расходы на аренду серверов — это инфраструктурный бюджет, а не технический долг.'
        }
      ]
    },
    {
      id: 'l3i_bus_factor',
      questionRu: 'Что означает метрика «bus factor»?',
      termEn: 'bus factor',
      termPronunciationRu: '[бас фэ́ктор]',
      options: [
        {
          textEn: 'Risk if key devs leave',
          textRu: 'Риск ухода ключевых разработчиков',
          pronunciationRu: '[риск иф ки дэвз лив]',
          type: 'correct',
          explanationRu: 'Минимальное число людей в команде, после внезапного ухода которых проект встанет. Bus factor = 1 означает, что все знания держит один человек.'
        },
        {
          textEn: 'Public transit delay rate',
          textRu: 'Частота опозданий автобусов',
          pronunciationRu: '[па́блик трэ́нзит диле́й рейт]',
          type: 'literal',
          explanationRu: 'Мрачноватая шутка-метафора: «сколько разработчиков должен сбить автобус, чтобы проект остановился».'
        },
        {
          textEn: 'Data bus transfer speed',
          textRu: 'Скорость шины данных',
          pronunciationRu: '[де́йта бас трэ́нсфер спид]',
          type: 'trap',
          explanationRu: 'Ловушка из-за термина data bus (шина данных). Bus factor относится к рискам в команде, а не к железу.'
        }
      ]
    },
    {
      id: 'l3i_yak_shaving',
      questionRu: 'Что разработчики называют «yak shaving»?',
      termEn: 'yak shaving',
      termPronunciationRu: '[як ше́йвинг]',
      options: [
        {
          textEn: 'Endless chain of tiny detours',
          textRu: 'Бесконечная цепочка побочных дел',
          pronunciationRu: '[э́ндлес чейн ов та́йни ди́турз]',
          type: 'correct',
          explanationRu: 'Цепочка побочных дел: хотел поменять цвет кнопки → пришлось обновить библиотеку → сломался Node → чинишь конфиг системы, забыв про исходную задачу.'
        },
        {
          textEn: 'Trimming a hairy animal',
          textRu: 'Стрижка мохнатого животного',
          pronunciationRu: '[три́минг э хэ́ри э́нимал]',
          type: 'literal',
          explanationRu: 'Буквально «бритьё яка» — мем из мультсериала про абсурдные подготовительные ритуалы, ставший классическим IT-термином.'
        },
        {
          textEn: 'Removing unused CSS rules',
          textRu: 'Удаление лишних CSS-стилей',
          pronunciationRu: '[риму́винг анъю́зд си-эс-э́с рулз]',
          type: 'trap',
          explanationRu: 'Очистка неиспользуемых стилей — это tree-shaking или чистка кода, а yak shaving — потеря фокуса в цепочке мелких препятствий.'
        }
      ]
    },
    {
      id: 'l3i_bikeshedding',
      questionRu: 'Что означает идиома «bikeshedding»?',
      termEn: 'bikeshedding',
      termPronunciationRu: '[байкше́динг]',
      options: [
        {
          textEn: 'Arguing over trivial details',
          textRu: 'Споры вокруг мелких деталей',
          pronunciationRu: '[а́ргьюинг о́увер три́виал дите́йлз]',
          type: 'correct',
          explanationRu: 'Когда команда часами спорит о мелочах (названии переменной или оттенке кнопки), потому что в них разбираются все, игнорируя сложную архитектуру.'
        },
        {
          textEn: 'Building a bicycle garage',
          textRu: 'Строительство навеса для велосипедов',
          pronunciationRu: '[би́лдинг э ба́йсикл гэра́ж]',
          type: 'literal',
          explanationRu: 'От «закона тривиальности Паркинсона»: комитет мгновенно одобрил проект АЭС, но полдня спорил о цвете навеса для велосипедов (bike shed).'
        },
        {
          textEn: 'Hiding bugs before demo',
          textRu: 'Скрытие багов перед демо',
          pronunciationRu: '[ха́йдинг багз бифо́р де́мо]',
          type: 'trap',
          explanationRu: 'Bikeshedding — это именно затяжные споры о неважных деталях, а не сокрытие ошибок.'
        }
      ]
    },
    {
      id: 'l3i_silver_bullet',
      questionRu: 'Что в IT означает фраза «silver bullet»?',
      termEn: 'silver bullet',
      termPronunciationRu: '[си́лвер бу́лит]',
      options: [
        {
          textEn: 'Magical universal solution',
          textRu: 'Универсальное «волшебное» решение',
          pronunciationRu: '[мэ́джикал юнивё́рсал солю́шн]',
          type: 'correct',
          explanationRu: '«Серебряная пуля» — чудо-инструмент, который якобы решает любую задачу разом. Фраза «There is no silver bullet» напоминает, что идеальных решений не бывает.'
        },
        {
          textEn: 'Metal ammo against monsters',
          textRu: 'Серебряная пуля против монстров',
          pronunciationRu: '[ме́тал э́мо эге́йнст мо́нстерз]',
          type: 'literal',
          explanationRu: 'В фольклоре серебряная пуля — единственное оружие, способное мгновенно победить оборотня.'
        },
        {
          textEn: 'Fastest sorting algorithm',
          textRu: 'Самый быстрый алгоритм сортировки',
          pronunciationRu: '[фа́стист со́ртинг э́лгоризм]',
          type: 'trap',
          explanationRu: 'Это не название алгоритма, а метафора о поисках несуществующего универсального лекарства в инженерии.'
        }
      ]
    },
    {
      id: 'l3i_rubber_ducking',
      questionRu: 'Что в программировании означает «rubber ducking»?',
      termEn: 'rubber ducking',
      termPronunciationRu: '[ра́бер да́кинг]',
      options: [
        {
          textEn: 'Debugging by explaining aloud',
          textRu: 'Поиск бага через объяснение вслух',
          pronunciationRu: '[диба́гинг бай икспле́йнинг эла́уд]',
          type: 'correct',
          explanationRu: 'Метод утёнка: когда ты вслух шаг за шагом объясняешь свой код игрушке (или коллеге) и сам внезапно находишь ошибку.'
        },
        {
          textEn: 'Playing with a bath toy',
          textRu: 'Игра с резиновой уточкой',
          pronunciationRu: '[пле́йинг виз э бас той]',
          type: 'literal',
          explanationRu: 'Буквально речь о резиновой уточке для ванны — многие разработчики действительно держат её на столе как «собеседника».'
        },
        {
          textEn: 'Skipping code review steps',
          textRu: 'Пропуск этапов код-ревью',
          pronunciationRu: '[ски́пинг ко́уд ривью́ степс]',
          type: 'trap',
          explanationRu: 'Наоборот, rubber ducking помогает внимательнее разобрать логику кода до того, как показывать его команде.'
        }
      ]
    },
    {
      id: 'l3i_spaghetti_code',
      questionRu: 'Что разработчики называют «spaghetti code»?',
      termEn: 'spaghetti code',
      termPronunciationRu: '[спаге́ти ко́уд]',
      options: [
        {
          textEn: 'Tangled unreadable logic',
          textRu: 'Запутанный нечитаемый код',
          pronunciationRu: '[тэ́нглд анри́дабл ло́джик]',
          type: 'correct',
          explanationRu: 'Запутанный, плохо структурированный код со множеством переплетённых связей, в котором невозможно разобраться и страшно что-то менять.'
        },
        {
          textEn: 'Long tangled noodles',
          textRu: 'Длинные спутанные макароны',
          pronunciationRu: '[лонг тэ́нглд ну́длз]',
          type: 'literal',
          explanationRu: 'Сравнение с тарелкой спагетти: потянешь за одну «макаронину» — сдвинется всё остальное.'
        },
        {
          textEn: 'Multi-language codebase',
          textRu: 'Код на нескольких языках',
          pronunciationRu: '[ма́лти-лэ́нгвидж ко́удбейс]',
          type: 'trap',
          explanationRu: 'Проект на нескольких языках может быть отлично организован. Спагетти-код — это именно хаотичная, нечитаемая логика.'
        }
      ]
    },
    {
      id: 'l3i_edge_case',
      questionRu: 'Что в разработке и тестировании означает «edge case»?',
      termEn: 'edge case',
      termPronunciationRu: '[эдж кейс]',
      options: [
        {
          textEn: 'Rare extreme input scenario',
          textRu: 'Редкий граничный сценарий',
          pronunciationRu: '[рэр икстри́м и́нпут сина́рио]',
          type: 'correct',
          explanationRu: '«Краевой случай» — редкая или граничная ситуация (например, пустое поле, 29 февраля, нулевой баланс), на которой программа часто ломается.'
        },
        {
          textEn: 'Protective phone border cover',
          textRu: 'Защитный чехол с бортиками',
          pronunciationRu: '[проте́ктив фо́ун бо́рдер ка́вер]',
          type: 'literal',
          explanationRu: 'Буквально edge — край, а case — чехол или случай. В быту это могло бы означать «чехол с бортиками».'
        },
        {
          textEn: 'Browser compatibility error',
          textRu: 'Ошибка совместимости браузера',
          pronunciationRu: '[бра́узер компэтиби́лити э́рор]',
          type: 'trap',
          explanationRu: 'Ловушка из-за браузера Microsoft Edge! Edge case не привязан к конкретному браузеру — это любой граничный сценарий работы программы.'
        }
      ]
    },
    {
      id: 'l3i_magic_number',
      questionRu: 'Что на код-ревью называют «magic number»?',
      termEn: 'magic number',
      termPronunciationRu: '[мэ́джик на́мбер]',
      options: [
        {
          textEn: 'Unexplained hardcoded constant',
          textRu: 'Непояснённое число прямо в коде',
          pronunciationRu: '[аникспле́йнд хардко́удид ко́нстант]',
          type: 'correct',
          explanationRu: 'Число вроде 86400 или 42, вставленное прямо в код без имени переменной и пояснения — непонятно, откуда оно взялось и что означает.'
        },
        {
          textEn: 'Lucky number in a trick',
          textRu: 'Счастливое число в фокусе',
          pronunciationRu: '[ла́ки на́мбер ин э трик]',
          type: 'literal',
          explanationRu: 'Буквально «магическое число» из фокусов — в коде оно «магическое», потому что работает непонятно почему.'
        },
        {
          textEn: 'Random encryption seed',
          textRu: 'Случайный ключ шифрования',
          pronunciationRu: '[рэ́ндом инкри́пшн сид]',
          type: 'trap',
          explanationRu: 'Случайное число для криптографии называют salt или seed, а magic number — это антипаттерн с непояснённой константой.'
        }
      ]
    },
    {
      id: 'l3i_cargo_cult',
      questionRu: 'Что в программировании означает «cargo cult»?',
      termEn: 'cargo cult',
      termPronunciationRu: '[ка́рго калт]',
      options: [
        {
          textEn: 'Blindly copying code rituals',
          textRu: 'Слепое копирование чужих практик',
          pronunciationRu: '[бла́йндли ко́пиинг ко́уд ри́чуалз]',
          type: 'correct',
          explanationRu: 'Бездумное копирование паттернов, кусков кода или практик крупных компаний без понимания, зачем они нужны и как работают.'
        },
        {
          textEn: 'Worshipping supply airplanes',
          textRu: 'Поклонение грузовым самолётам',
          pronunciationRu: '[вё́ршипинг сапла́й э́рплейнз]',
          type: 'literal',
          explanationRu: 'Исторический термин: культ карго, когда люди строили макеты взлётных полос из бамбука в надежде, что снова прилетят самолёты с грузом.'
        },
        {
          textEn: 'Using Rust package manager',
          textRu: 'Использование пакетного менеджера Rust',
          pronunciationRu: '[ю́зинг раст пэ́кидж мэ́ниджер]',
          type: 'trap',
          explanationRu: 'Коварная ловушка: менеджер пакетов языка Rust действительно называется Cargo, но идиома cargo cult означает совсем другое.'
        }
      ]
    }
  ];
})(window);
