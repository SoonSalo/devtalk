(function (global) {
  'use strict';

  var raw = global.DevTalkRawData || {};

  function cloneArray(arr) {
    return Array.isArray(arr) ? arr.slice() : [];
  }

  function shuffle(arr) {
    var list = cloneArray(arr);
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }

  function sample(arr, count) {
    return shuffle(arr).slice(0, count);
  }

  var datasets = {
    level1_nouns: cloneArray(raw.level1_nouns),
    level2_verbs: cloneArray(raw.level2_verbs),
    level2_phrases: cloneArray(raw.level2_phrases),
    level3_idioms: cloneArray(raw.level3_idioms),
    level3_acronyms: cloneArray(raw.level3_acronyms)
  };

  function getDeck(modeKey) {
    switch (modeKey) {
      case 'level1':
        return shuffle(datasets.level1_nouns).map(function (card) {
          return Object.assign({}, card, { levelGroup: 1 });
        });

      case 'level2_verbs':
        return shuffle(datasets.level2_verbs).map(function (card) {
          return Object.assign({}, card, { levelGroup: 2 });
        });

      case 'level2_phrases':
        return shuffle(datasets.level2_phrases).map(function (card) {
          return Object.assign({}, card, { levelGroup: 2 });
        });

      case 'level2_mixed':
        return sample(datasets.level2_verbs.concat(datasets.level2_phrases), 10).map(function (card) {
          return Object.assign({}, card, { levelGroup: 2 });
        });

      case 'level3_idioms':
        return shuffle(datasets.level3_idioms).map(function (card) {
          return Object.assign({}, card, { levelGroup: 3 });
        });

      case 'level3_acronyms':
        return shuffle(datasets.level3_acronyms).map(function (card) {
          return Object.assign({}, card, { levelGroup: 3 });
        });

      case 'level3_mixed':
        return sample(datasets.level3_idioms.concat(datasets.level3_acronyms), 10).map(function (card) {
          return Object.assign({}, card, { levelGroup: 3 });
        });

      case 'placement_test': {
        var l1 = sample(datasets.level1_nouns, 5).map(function (card) {
          return Object.assign({}, card, { levelGroup: 1 });
        });
        var l2 = sample(datasets.level2_verbs.concat(datasets.level2_phrases), 5).map(function (card) {
          return Object.assign({}, card, { levelGroup: 2 });
        });
        var l3 = sample(datasets.level3_idioms.concat(datasets.level3_acronyms), 5).map(function (card) {
          return Object.assign({}, card, { levelGroup: 3 });
        });
        return l1.concat(l2, l3);
      }

      default:
        return [];
    }
  }

  var modeMeta = {
    level1: {
      title: 'Level 1 · Существительные',
      shortTitle: 'Level 1',
      parentScreen: 'home',
      isTest: false
    },
    level2_verbs: {
      title: 'Level 2 · Глаголы',
      shortTitle: 'Глаголы',
      parentScreen: 'level2_select',
      isTest: false
    },
    level2_phrases: {
      title: 'Level 2 · Фразы',
      shortTitle: 'Фразы и словосочетания',
      parentScreen: 'level2_select',
      isTest: false
    },
    level2_mixed: {
      title: 'Level 2 · Смешанный режим',
      shortTitle: 'Level 2 · Микс',
      parentScreen: 'level2_select',
      isTest: false
    },
    level3_idioms: {
      title: 'Level 3 · Идиомы',
      shortTitle: 'Идиомы',
      parentScreen: 'level3_select',
      isTest: false
    },
    level3_acronyms: {
      title: 'Level 3 · Аббревиатуры',
      shortTitle: 'Аббревиатуры',
      parentScreen: 'level3_select',
      isTest: false
    },
    level3_mixed: {
      title: 'Level 3 · Смешанный режим',
      shortTitle: 'Level 3 · Микс',
      parentScreen: 'level3_select',
      isTest: false
    },
    placement_test: {
      title: 'Тест на уровень',
      shortTitle: 'Тест',
      parentScreen: 'home',
      isTest: true
    }
  };

  global.DevTalkData = {
    datasets: datasets,
    modeMeta: modeMeta,
    shuffle: shuffle,
    getDeck: getDeck,
    getTotalCardCount: function () {
      return (
        datasets.level1_nouns.length +
        datasets.level2_verbs.length +
        datasets.level2_phrases.length +
        datasets.level3_idioms.length +
        datasets.level3_acronyms.length
      );
    }
  };
})(window);
