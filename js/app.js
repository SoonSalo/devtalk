(function (global) {
  'use strict';

  var Data = global.DevTalkData;
  if (!Data) {
    console.error('DevTalkData is not loaded.');
    return;
  }

  /* ==================== CONFIGURATION ==================== */

  var SUBSET_CONFIG = {
    2: {
      badgeText: 'Level 2 · Средний',
      badgeClass: 'level-badge level-badge--l2',
      title: 'Действия и контекст',
      subtitle: 'Выбери набор карточек для 2-го уровня или запусти случайный микс',
      options: [
        {
          modeKey: 'level2_verbs',
          title: 'Глаголы',
          countLabel: '10 карточек',
          desc: 'Разговорные глаголы разработчиков: ship, squash, deploy, push, nuke, refactor...',
          icon: '⚡'
        },
        {
          modeKey: 'level2_phrases',
          title: 'Фразы и словосочетания',
          countLabel: '10 карточек',
          desc: 'Короткие рабочие реплики, объединяющие базовые термины из Level 1 и глаголы',
          icon: '💬'
        },
        {
          modeKey: 'level2_mixed',
          title: 'Смешанный режим',
          countLabel: '10 случайных',
          desc: 'Случайный раунд из обоих наборов 2-го уровня: глаголы + рабочие фразы',
          icon: '🎲'
        }
      ]
    },
    3: {
      badgeText: 'Level 3 · Продвинутый',
      badgeClass: 'level-badge level-badge--l3',
      title: 'Senior-сленг',
      subtitle: 'Идиомы из инженерной культуры, рабочие аббревиатуры или всё вместе',
      options: [
        {
          modeKey: 'level3_idioms',
          title: 'Идиомы',
          countLabel: '10 карточек',
          desc: 'Сложные IT-метафоры: technical debt, bus factor, yak shaving, bikeshedding...',
          icon: '🧠'
        },
        {
          modeKey: 'level3_acronyms',
          title: 'Аббревиатуры',
          countLabel: '10 карточек',
          desc: 'Рабочий сленг GitHub, Jira и Slack: LGTM, WIP, DRY, ETA, PR, TBD, MVP...',
          icon: '⌨️'
        },
        {
          modeKey: 'level3_mixed',
          title: 'Смешанный режим',
          countLabel: '10 случайных',
          desc: 'Случайный раунд из обоих наборов 3-го уровня: идиомы + аббревиатуры',
          icon: '🎲'
        }
      ]
    }
  };

  var ROLE_LABELS = {
    correct: 'IT-значение',
    literal: 'Буквальное значение',
    trap: 'Неверно'
  };

  var STAGE_LABELS = {
    1: { text: 'Этап 1 · Level 1', cls: 'stage-pill stage-pill--l1' },
    2: { text: 'Этап 2 · Level 2', cls: 'stage-pill stage-pill--l2' },
    3: { text: 'Этап 3 · Level 3', cls: 'stage-pill stage-pill--l3' }
  };

  var OPTION_KEYS = ['A', 'B', 'C'];

  /* ==================== APPLICATION STATE ==================== */

  var state = {
    screen: 'home',
    subsetLevel: null,
    modeKey: null,
    deck: [],
    currentIndex: 0,
    answered: false,
    score: 0,
    streak: 0,
    bestStreak: 0,
    levelScores: { 1: 0, 2: 0, 3: 0 },
    recommendedLevel: null
  };

  /* ==================== DOM REFERENCES ==================== */

  var dom = {
    screens: {
      home: document.getElementById('screen-home'),
      subset: document.getElementById('screen-subset'),
      quiz: document.getElementById('screen-quiz'),
      results: document.getElementById('screen-results')
    },
    themeToggle: document.getElementById('btn-theme-toggle'),
    themeMeta: document.querySelector('meta[name="theme-color"]'),
    btnStartTest: document.getElementById('btn-start-test'),

    // Subset screen
    btnSubsetBack: document.getElementById('btn-subset-back'),
    subsetBadge: document.getElementById('subset-level-badge'),
    subsetTitle: document.getElementById('subset-title'),
    subsetSubtitle: document.getElementById('subset-subtitle'),
    subsetOptions: document.getElementById('subset-options'),

    // Quiz screen
    btnQuizBack: document.getElementById('btn-quiz-back'),
    progressBar: document.getElementById('quiz-progress-bar'),
    progressFill: document.getElementById('quiz-progress-fill'),
    progressText: document.getElementById('quiz-progress-text'),
    streakPill: document.getElementById('quiz-streak-pill'),
    streakCount: document.getElementById('quiz-streak-count'),
    modePill: document.getElementById('quiz-mode-pill'),
    stagePill: document.getElementById('quiz-stage-pill'),
    questionText: document.getElementById('question-text'),
    optionsList: document.getElementById('options-list'),
    quizFooter: document.getElementById('quiz-footer'),
    feedbackBanner: document.getElementById('feedback-banner'),
    btnNextQuestion: document.getElementById('btn-next-question'),
    btnNextLabel: document.getElementById('btn-next-label'),

    // Results screen
    resultsModeTag: document.getElementById('results-mode-tag'),
    resultsVerdict: document.getElementById('results-verdict'),
    resultsVerdictTitle: document.getElementById('results-verdict-title'),
    resultsVerdictRec: document.getElementById('results-verdict-rec'),
    resultsStandardHead: document.getElementById('results-standard-head'),
    resultsScoreBig: document.getElementById('results-score-big'),
    resultsComment: document.getElementById('results-comment'),
    resultsStatsGrid: document.getElementById('results-stats-grid'),
    statScoreTile: document.getElementById('stat-score-tile'),
    statScoreValue: document.getElementById('stat-score-value'),
    statAccuracyValue: document.getElementById('stat-accuracy-value'),
    statStreakValue: document.getElementById('stat-streak-value'),
    resultsBreakdown: document.getElementById('results-breakdown'),
    bdL1Score: document.getElementById('bd-l1-score'),
    bdL2Score: document.getElementById('bd-l2-score'),
    bdL3Score: document.getElementById('bd-l3-score'),
    bdL1Bar: document.getElementById('bd-l1-bar'),
    bdL2Bar: document.getElementById('bd-l2-bar'),
    bdL3Bar: document.getElementById('bd-l3-bar'),
    btnRecommendedLevel: document.getElementById('btn-recommended-level'),
    btnRecommendedLabel: document.getElementById('btn-recommended-label'),
    btnRetryRound: document.getElementById('btn-retry-round'),
    btnRetryLabel: document.getElementById('btn-retry-label'),
    btnGoHome: document.getElementById('btn-go-home')
  };

  /* ==================== THEME MANAGEMENT ==================== */

  function applyTheme(theme) {
    var safeTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', safeTheme);
    if (dom.themeMeta) {
      dom.themeMeta.setAttribute('content', safeTheme === 'light' ? '#f4f7fb' : '#0b1120');
    }
    try {
      global.localStorage.setItem('devtalk_theme', safeTheme);
    } catch (e) {
      // Ignore storage restrictions in private mode or file://
    }
  }

  function initTheme() {
    var saved = null;
    try {
      saved = global.localStorage.getItem('devtalk_theme');
    } catch (e) {
      saved = null;
    }
    applyTheme(saved || 'dark');
  }

  /* ==================== NAVIGATION ==================== */

  function showScreen(screenName) {
    state.screen = screenName;
    Object.keys(dom.screens).forEach(function (key) {
      var el = dom.screens[key];
      if (!el) return;
      var active = key === screenName;
      el.hidden = !active;
      el.classList.toggle('screen--active', active);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openSubsetScreen(levelNumber) {
    var cfg = SUBSET_CONFIG[levelNumber];
    if (!cfg) return;

    state.subsetLevel = levelNumber;
    dom.subsetBadge.textContent = cfg.badgeText;
    dom.subsetBadge.className = cfg.badgeClass;
    dom.subsetTitle.textContent = cfg.title;
    dom.subsetSubtitle.textContent = cfg.subtitle;

    dom.subsetOptions.innerHTML = '';

    cfg.options.forEach(function (opt) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'subset-btn';
      btn.setAttribute('data-mode', opt.modeKey);

      var body = document.createElement('div');
      body.className = 'subset-btn__body';

      var head = document.createElement('div');
      head.className = 'subset-btn__head';

      var title = document.createElement('span');
      title.className = 'subset-btn__title';
      title.textContent = opt.title;

      var count = document.createElement('span');
      count.className = 'subset-btn__count';
      count.textContent = opt.countLabel;

      head.appendChild(title);
      head.appendChild(count);

      var desc = document.createElement('span');
      desc.className = 'subset-btn__desc';
      desc.textContent = opt.desc;

      body.appendChild(head);
      body.appendChild(desc);

      var iconWrap = document.createElement('span');
      iconWrap.className = 'subset-btn__icon';
      iconWrap.setAttribute('aria-hidden', 'true');
      iconWrap.textContent = opt.icon;

      btn.appendChild(body);
      btn.appendChild(iconWrap);

      btn.addEventListener('click', function () {
        startRound(opt.modeKey);
      });

      dom.subsetOptions.appendChild(btn);
    });

    showScreen('subset');
  }

  /* ==================== QUIZ ENGINE ==================== */

  function startRound(modeKey) {
    var deck = Data.getDeck(modeKey);
    if (!deck.length) return;

    state.modeKey = modeKey;
    state.deck = deck;
    state.currentIndex = 0;
    state.answered = false;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.levelScores = { 1: 0, 2: 0, 3: 0 };

    updateStreakUI(false);
    showScreen('quiz');
    renderCurrentCard();
  }

  function renderQuestionWithHighlight(container, questionRu, termEn, termPronunciationRu) {
    container.innerHTML = '';
    if (!termEn) {
      container.textContent = questionRu;
      return;
    }

    function appendPronSpan() {
      if (!termPronunciationRu) return;
      var pronSpan = document.createElement('span');
      pronSpan.className = 'term-pron';
      pronSpan.textContent = termPronunciationRu;
      container.appendChild(document.createTextNode(' '));
      container.appendChild(pronSpan);
    }

    // Prefer stripping surrounding guillemets when they directly wrap the term
    var wrappedGuillemets = '«' + termEn + '»';
    var wrappedQuotes = '"' + termEn + '"';
    var matchTarget = null;
    var matchIndex = -1;

    if (questionRu.indexOf(wrappedGuillemets) !== -1) {
      matchTarget = wrappedGuillemets;
      matchIndex = questionRu.indexOf(wrappedGuillemets);
    } else if (questionRu.indexOf(wrappedQuotes) !== -1) {
      matchTarget = wrappedQuotes;
      matchIndex = questionRu.indexOf(wrappedQuotes);
    } else {
      matchTarget = termEn;
      matchIndex = questionRu.toLowerCase().indexOf(termEn.toLowerCase());
    }

    if (matchIndex === -1) {
      container.appendChild(document.createTextNode(questionRu + ' '));
      var fallbackSpan = document.createElement('span');
      fallbackSpan.className = 'term-highlight';
      fallbackSpan.textContent = termEn;
      container.appendChild(fallbackSpan);
      appendPronSpan();
      return;
    }

    var before = questionRu.slice(0, matchIndex);
    var after = questionRu.slice(matchIndex + matchTarget.length);
    var matchedTerm =
      matchTarget === wrappedGuillemets || matchTarget === wrappedQuotes
        ? termEn
        : questionRu.slice(matchIndex, matchIndex + matchTarget.length);

    if (before) {
      container.appendChild(document.createTextNode(before));
    }

    var highlight = document.createElement('span');
    highlight.className = 'term-highlight';
    highlight.textContent = matchedTerm;
    container.appendChild(highlight);
    appendPronSpan();

    if (after) {
      container.appendChild(document.createTextNode(after));
    }
  }

  function updateProgressUI(completedCount) {
    var total = state.deck.length;
    var displayNumber = Math.min(state.currentIndex + 1, total);
    var pct = total > 0 ? Math.round((completedCount / total) * 100) : 0;

    dom.progressText.textContent = displayNumber + ' / ' + total;
    dom.progressFill.style.width = pct + '%';
    dom.progressBar.setAttribute('aria-valuemax', String(total));
    dom.progressBar.setAttribute('aria-valuenow', String(completedCount));
  }

  function updateStreakUI(shouldBump) {
    dom.streakCount.textContent = String(state.streak);
    dom.streakPill.classList.toggle('streak-pill--active', state.streak > 0);
    dom.streakPill.classList.remove('streak-pill--bump');

    if (shouldBump && state.streak > 0) {
      // Force reflow so keyframe animation replays cleanly
      void dom.streakPill.offsetWidth;
      dom.streakPill.classList.add('streak-pill--bump');
    }
  }

  function renderCurrentCard() {
    var card = state.deck[state.currentIndex];
    var meta = Data.modeMeta[state.modeKey];
    if (!card || !meta) return;

    state.answered = false;

    // Header pills & progress
    dom.modePill.textContent = meta.title;
    if (meta.isTest) {
      var stage = STAGE_LABELS[card.levelGroup] || STAGE_LABELS[1];
      dom.stagePill.hidden = false;
      dom.stagePill.textContent = stage.text;
      dom.stagePill.className = stage.cls;
    } else {
      dom.stagePill.hidden = true;
    }

    updateProgressUI(state.currentIndex);

    // Static question with inline English term and Cyrillic pronunciation
    renderQuestionWithHighlight(dom.questionText, card.questionRu, card.termEn, card.termPronunciationRu);

    // Shuffle options randomly for every question
    var shuffledOptions = Data.shuffle(card.options);
    dom.optionsList.innerHTML = '';

    shuffledOptions.forEach(function (option, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card';
      btn.setAttribute('data-option-index', String(idx));
      btn.setAttribute('data-option-type', option.type);

      // Top row
      var topRow = document.createElement('div');
      topRow.className = 'option-card__top';

      var lead = document.createElement('div');
      lead.className = 'option-card__lead';

      var keyBadge = document.createElement('span');
      keyBadge.className = 'option-card__key';
      keyBadge.setAttribute('aria-hidden', 'true');
      keyBadge.textContent = OPTION_KEYS[idx] || String(idx + 1);

      var textEl = document.createElement('span');
      textEl.className = 'option-card__text';

      var enEl = document.createElement('span');
      enEl.className = 'option-card__en';
      enEl.textContent = option.textEn;
      textEl.appendChild(enEl);

      if (option.textRu) {
        var sepEl = document.createElement('span');
        sepEl.className = 'option-card__sep';
        sepEl.textContent = ' / ';

        var ruEl = document.createElement('span');
        ruEl.className = 'option-card__ru';
        ruEl.textContent = option.textRu;

        textEl.appendChild(sepEl);
        textEl.appendChild(ruEl);
      }

      lead.appendChild(keyBadge);
      lead.appendChild(textEl);

      var badgesWrap = document.createElement('div');
      badgesWrap.className = 'option-card__badges';
      badgesWrap.hidden = true;

      var roleBadge = document.createElement('span');
      roleBadge.className = 'role-badge';
      roleBadge.textContent = ROLE_LABELS[option.type] || '';
      badgesWrap.appendChild(roleBadge);

      topRow.appendChild(lead);
      topRow.appendChild(badgesWrap);

      // Smoothly expandable details (revealed after click)
      var details = document.createElement('div');
      details.className = 'option-card__details';
      details.setAttribute('aria-hidden', 'true');

      var detailsInner = document.createElement('div');
      detailsInner.className = 'option-card__details-inner';

      var detailsBox = document.createElement('div');
      detailsBox.className = 'option-card__details-box';

      var explainEl = document.createElement('p');
      explainEl.className = 'option-card__explain';
      explainEl.textContent = option.explanationRu;

      detailsBox.appendChild(explainEl);
      detailsInner.appendChild(detailsBox);
      details.appendChild(detailsInner);

      btn.appendChild(topRow);
      btn.appendChild(details);

      btn.addEventListener('click', function () {
        handleOptionSelect(btn, option, card);
      });

      dom.optionsList.appendChild(btn);
    });

    // Hide footer until user answers
    dom.quizFooter.hidden = true;
    dom.feedbackBanner.className = 'feedback-banner';
    dom.feedbackBanner.textContent = '';
  }

  function handleOptionSelect(selectedBtn, selectedOption, card) {
    if (state.answered) return;
    state.answered = true;

    // Lock and reveal ALL 3 option cards simultaneously
    var allButtons = dom.optionsList.querySelectorAll('.option-card');
    allButtons.forEach(function (btn) {
      btn.disabled = true;
      var type = btn.getAttribute('data-option-type');
      btn.classList.add('option-card--revealed', 'option-card--' + type);

      var badgesWrap = btn.querySelector('.option-card__badges');
      if (badgesWrap) {
        badgesWrap.hidden = false;
        if (btn === selectedBtn) {
          btn.classList.add('option-card--selected');
          var chosenTag = document.createElement('span');
          chosenTag.className = 'chosen-tag';
          chosenTag.textContent = 'Ваш выбор';
          badgesWrap.appendChild(chosenTag);
        }
      }

      var details = btn.querySelector('.option-card__details');
      if (details) {
        details.setAttribute('aria-hidden', 'false');
      }
    });

    // Scoring & streak
    if (selectedOption.type === 'correct') {
      state.score += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) {
        state.bestStreak = state.streak;
      }
      if (card.levelGroup && typeof state.levelScores[card.levelGroup] === 'number') {
        state.levelScores[card.levelGroup] += 1;
      }
      updateStreakUI(true);

      dom.feedbackBanner.className = 'feedback-banner feedback-banner--correct';
      dom.feedbackBanner.textContent =
        state.streak >= 3
          ? 'Верно! Серия из ' + state.streak + ' подряд 🔥'
          : 'Верно! Точное попадание в IT-значение.';
    } else if (selectedOption.type === 'literal') {
      state.streak = 0;
      updateStreakUI(false);

      dom.feedbackBanner.className = 'feedback-banner feedback-banner--literal';
      dom.feedbackBanner.textContent = 'Почти! Это буквальное значение — сравни с зелёной карточкой.';
    } else {
      state.streak = 0;
      updateStreakUI(false);

      dom.feedbackBanner.className = 'feedback-banner feedback-banner--trap';
      dom.feedbackBanner.textContent = 'Неверно — правильное IT-значение выделено зелёным.';
    }

    // Advance progress bar smoothly after answer
    updateProgressUI(state.currentIndex + 1);

    // Show Next / Results button
    var isLast = state.currentIndex >= state.deck.length - 1;
    dom.btnNextLabel.textContent = isLast ? 'Результаты' : 'Далее';
    dom.quizFooter.hidden = false;
  }

  function goToNextStep() {
    if (!state.answered) return;

    if (state.currentIndex < state.deck.length - 1) {
      state.currentIndex += 1;
      renderCurrentCard();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      renderResultsScreen();
    }
  }

  /* ==================== RESULTS SCREEN ==================== */

  function getStandardFeedback(accuracy) {
    if (accuracy >= 90) {
      return {
        icon: '🏆',
        text: 'Блестяще! Ты уверенно ориентируешься в этом наборе IT-сленга.'
      };
    }
    if (accuracy >= 70) {
      return {
        icon: '🚀',
        text: 'Отличный результат! Большинство терминов уже в твоём словарном запасе.'
      };
    }
    if (accuracy >= 50) {
      return {
        icon: '💡',
        text: 'Хорошее начало! Ещё один раунд поможет закрепить сложные выражения.'
      };
    }
    return {
      icon: '🌱',
      text: 'Отличная тренировка! Пройди раунд ещё раз — карточки уже станут намного понятнее.'
    };
  }

  function getTestVerdict(score) {
    if (score <= 5) {
      return {
        title: 'Starter / Начинающий',
        boxClass: 'verdict-box verdict-box--starter',
        icon: '🌱',
        recommendation:
          'Отличная стартовая точка! Рекомендуем начать с Level 1, чтобы уверенно освоить базовые IT-существительные и не путать их с буквальным переводом.',
        recommendedTarget: 'level1',
        buttonLabel: 'Перейти к Level 1'
      };
    }
    if (score <= 10) {
      return {
        title: 'Middle / Уверенный',
        boxClass: 'verdict-box verdict-box--middle',
        icon: '🚀',
        recommendation:
          'Уверенная база! Рекомендуем прокачать Level 2 — разговорные глаголы разработчиков и живые рабочие фразы.',
        recommendedTarget: 'level2',
        buttonLabel: 'Перейти к Level 2'
      };
    }
    return {
      title: 'Senior / Профи',
      boxClass: 'verdict-box verdict-box--senior',
      icon: '🏆',
      recommendation:
        'Отличный результат! Ты свободно читаешь рабочий сленг — можно оттачивать Level 3 (идиомы и аббревиатуры) или Смешанный режим.',
      recommendedTarget: 'level3',
      buttonLabel: 'Перейти к Level 3'
    };
  }

  function renderResultsScreen() {
    var meta = Data.modeMeta[state.modeKey];
    var total = state.deck.length;
    var accuracy = total > 0 ? Math.round((state.score / total) * 100) : 0;

    dom.resultsModeTag.textContent = meta ? meta.title : 'Результаты';
    dom.statAccuracyValue.textContent = accuracy + '%';
    dom.statStreakValue.textContent = '🔥 ' + state.bestStreak;

    if (meta && meta.isTest) {
      var verdict = getTestVerdict(state.score);
      state.recommendedLevel = verdict.recommendedTarget;

      dom.resultsStandardHead.hidden = true;
      dom.resultsVerdict.hidden = false;
      dom.resultsVerdict.className = verdict.boxClass;
      dom.resultsVerdictTitle.textContent = verdict.title;
      dom.resultsVerdictRec.textContent = verdict.recommendation;

      dom.statScoreTile.hidden = false;
      dom.statScoreValue.textContent = state.score + ' / ' + total;
      dom.resultsStatsGrid.classList.add('stats-grid--three');

      // Breakdown
      dom.resultsBreakdown.hidden = false;
      dom.bdL1Score.textContent = state.levelScores[1] + ' / 5';
      dom.bdL2Score.textContent = state.levelScores[2] + ' / 5';
      dom.bdL3Score.textContent = state.levelScores[3] + ' / 5';

      dom.bdL1Bar.style.width = '0%';
      dom.bdL2Bar.style.width = '0%';
      dom.bdL3Bar.style.width = '0%';

      dom.btnRecommendedLevel.hidden = false;
      dom.btnRecommendedLabel.textContent = verdict.buttonLabel;
      dom.btnRetryLabel.textContent = 'Пройти тест заново';

      showScreen('results');

      // Smoothly animate breakdown bars on next frame
      global.requestAnimationFrame(function () {
        dom.bdL1Bar.style.width = Math.round((state.levelScores[1] / 5) * 100) + '%';
        dom.bdL2Bar.style.width = Math.round((state.levelScores[2] / 5) * 100) + '%';
        dom.bdL3Bar.style.width = Math.round((state.levelScores[3] / 5) * 100) + '%';
      });
    } else {
      var feedback = getStandardFeedback(accuracy);
      state.recommendedLevel = null;

      dom.resultsVerdict.hidden = true;
      dom.resultsStandardHead.hidden = false;
      dom.resultsScoreBig.textContent = state.score + ' / ' + total;
      dom.resultsComment.textContent = feedback.text;

      dom.statScoreTile.hidden = true;
      dom.resultsStatsGrid.classList.remove('stats-grid--three');
      dom.resultsBreakdown.hidden = true;

      dom.btnRecommendedLevel.hidden = true;
      dom.btnRetryLabel.textContent = 'Пройти ещё раз';

      showScreen('results');
    }
  }

  /* ==================== EVENT BINDINGS ==================== */

  function bindEvents() {
    // Theme toggle
    dom.themeToggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'light' ? 'dark' : 'light');
    });

    // Home screen actions
    dom.btnStartTest.addEventListener('click', function () {
      startRound('placement_test');
    });

    var levelCards = document.querySelectorAll('.level-card[data-action]');
    levelCards.forEach(function (cardBtn) {
      cardBtn.addEventListener('click', function () {
        var action = cardBtn.getAttribute('data-action');
        if (action === 'level1') {
          startRound('level1');
        } else if (action === 'level2') {
          openSubsetScreen(2);
        } else if (action === 'level3') {
          openSubsetScreen(3);
        }
      });
    });

    // Subset screen back button
    dom.btnSubsetBack.addEventListener('click', function () {
      showScreen('home');
    });

    // Quiz back button
    dom.btnQuizBack.addEventListener('click', function () {
      var meta = Data.modeMeta[state.modeKey];
      if (meta && meta.parentScreen === 'level2_select') {
        openSubsetScreen(2);
      } else if (meta && meta.parentScreen === 'level3_select') {
        openSubsetScreen(3);
      } else {
        showScreen('home');
      }
    });

    // Quiz next button
    dom.btnNextQuestion.addEventListener('click', goToNextStep);

    // Results actions
    dom.btnRecommendedLevel.addEventListener('click', function () {
      if (state.recommendedLevel === 'level1') {
        startRound('level1');
      } else if (state.recommendedLevel === 'level2') {
        openSubsetScreen(2);
      } else if (state.recommendedLevel === 'level3') {
        openSubsetScreen(3);
      } else {
        showScreen('home');
      }
    });

    dom.btnRetryRound.addEventListener('click', function () {
      if (state.modeKey) {
        startRound(state.modeKey);
      }
    });

    dom.btnGoHome.addEventListener('click', function () {
      showScreen('home');
    });

    // Keyboard shortcuts for desktop comfort
    document.addEventListener('keydown', function (event) {
      if (state.screen !== 'quiz') return;

      if (!state.answered && (event.key === '1' || event.key === '2' || event.key === '3')) {
        var idx = Number(event.key) - 1;
        var targetBtn = dom.optionsList.querySelector('.option-card[data-option-index="' + idx + '"]');
        if (targetBtn && !targetBtn.disabled) {
          targetBtn.click();
        }
      } else if (state.answered && event.key === 'Enter') {
        event.preventDefault();
        goToNextStep();
      }
    });
  }

  /* ==================== INITIALIZATION ==================== */

  function init() {
    initTheme();
    bindEvents();
    showScreen('home');
  }

  init();
})(window);
