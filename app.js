(() => {
  "use strict";

  const DATA = window.COURSE_DATA;
  const STORAGE_KEY = "bloomEnglish.progress.v1";
  const APP_VERSION = 1;
  const DAY = 24 * 60 * 60 * 1000;

  const defaultState = {
    version: APP_VERSION,
    profile: { name: "Wiola", dailyGoal: 15 },
    completedLessons: [],
    exerciseResults: {},
    flashcards: {},
    tests: {},
    activity: {},
    writingDrafts: {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const session = {
    lessonFilter: "all",
    revealedCard: false,
    forceReview: false,
    selectedWriting: DATA.writingPrompts[0].id,
    deferredInstall: null
  };

  let state = loadState();
  const app = document.querySelector("#app");
  const toast = document.querySelector("#toast");
  const installDialog = document.querySelector("#install-dialog");

  function cloneDefault() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved || typeof saved !== "object") return cloneDefault();
      return {
        ...cloneDefault(),
        ...saved,
        profile: { ...defaultState.profile, ...(saved.profile || {}) },
        completedLessons: Array.isArray(saved.completedLessons) ? saved.completedLessons : [],
        exerciseResults: saved.exerciseResults || {},
        flashcards: saved.flashcards || {},
        tests: saved.tests || {},
        activity: saved.activity || {},
        writingDrafts: saved.writingDrafts || {}
      };
    } catch (error) {
      console.warn("Nie udało się odczytać zapisanych postępów.", error);
      return cloneDefault();
    }
  }

  function saveState() {
    state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      showToast("Nie udało się zapisać postępu. Pamięć urządzenia może być pełna.");
    }
  }

  function dateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function addActivity(minutes) {
    const today = dateKey();
    state.activity[today] = (Number(state.activity[today]) || 0) + minutes;
    saveState();
  }

  function todayMinutes() {
    return Number(state.activity[dateKey()]) || 0;
  }

  function calculateStreak() {
    let streak = 0;
    const cursor = new Date();
    if (!state.activity[dateKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
    while ((Number(state.activity[dateKey(cursor)]) || 0) > 0) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }

  function exerciseAccuracy() {
    const values = Object.values(state.exerciseResults);
    const attempts = values.reduce((sum, result) => sum + (Number(result.attempts) || 0), 0);
    const correct = values.reduce((sum, result) => sum + (Number(result.correctAttempts) || 0), 0);
    return attempts ? Math.round((correct / attempts) * 100) : 0;
  }

  function lessonProgress(lesson) {
    const solved = lesson.exercises.filter((exercise) => state.exerciseResults[exercise.id]?.correct).length;
    return { solved, total: lesson.exercises.length, percent: Math.round((solved / lesson.exercises.length) * 100) };
  }

  function allFlashcards() {
    return DATA.lessons.flatMap((lesson) =>
      lesson.vocabulary.map(([word, translation, example], index) => ({
        id: `${lesson.id}v${index + 1}`,
        lessonId: lesson.id,
        level: lesson.level,
        word,
        translation,
        example
      }))
    );
  }

  function dueFlashcards() {
    const now = Date.now();
    const cards = allFlashcards();
    if (session.forceReview) return cards;
    return cards.filter((card) => !state.flashcards[card.id] || Number(state.flashcards[card.id].dueAt) <= now);
  }

  function reviewedCardCount() {
    return Object.values(state.flashcards).filter((card) => (Number(card.repetitions) || 0) > 0).length;
  }

  function nextLesson() {
    return DATA.lessons.find((lesson) => !state.completedLessons.includes(lesson.id)) || DATA.lessons[0];
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function currentRoute() {
    return location.hash.replace(/^#\/?/, "") || "start";
  }

  function navigate(route) {
    const target = `#${route}`;
    if (location.hash === target) {
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      location.hash = target;
    }
  }

  function routeRoot(route) {
    if (route.startsWith("lesson/")) return "lessons";
    if (route.startsWith("test/")) return "practice";
    return route.split("/")[0];
  }

  function setActiveNavigation(route) {
    const root = routeRoot(route);
    document.querySelectorAll("[data-nav]").forEach((button) => {
      button.classList.toggle("active", button.dataset.nav === root);
      if (button.closest("nav")) {
        if (button.dataset.nav === root) button.setAttribute("aria-current", "page");
        else button.removeAttribute("aria-current");
      }
    });
  }

  function statCard(icon, value, label) {
    return `<article class="stat-card"><div class="stat-top"><span class="stat-icon" aria-hidden="true">${icon}</span></div><strong>${value}</strong><span>${label}</span></article>`;
  }

  function lessonCard(lesson) {
    const complete = state.completedLessons.includes(lesson.id);
    const progress = lessonProgress(lesson);
    return `
      <button class="lesson-card ${lesson.accent} ${complete ? "completed" : ""}" type="button" data-open-lesson="${lesson.id}">
        <span class="unit-number">${lesson.unit}</span>
        <span>
          <span class="lesson-meta"><span>${lesson.level}</span><span>${lesson.category}</span><span>${lesson.minutes} min</span></span>
          <h3>${lesson.title}</h3>
          <p>${lesson.subtitle}</p>
          ${complete ? `<span class="completed-mark">✓ Lekcja ukończona</span>` : progress.solved ? `<span class="completed-mark">${progress.solved}/${progress.total} ćwiczeń</span>` : ""}
        </span>
        <span class="card-arrow" aria-hidden="true">→</span>
      </button>`;
  }

  function renderStart() {
    const lesson = nextLesson();
    const goal = Math.max(1, Number(state.profile.dailyGoal) || 15);
    const minutes = todayMinutes();
    const goalPercent = Math.min(100, Math.round((minutes / goal) * 100));
    const complete = state.completedLessons.length;
    const due = dueFlashcards().length;
    const name = escapeHtml(state.profile.name || "Wiola");

    return `
      <div class="page">
        <section class="hero">
          <div class="hero-copy">
            <span class="eyebrow">Twój angielski, krok po kroku</span>
            <h1>Cześć, ${name}!<br>Let’s make progress.</h1>
            <p>Krótka lekcja dziennie wystarczy, by przejść od swobodnego B2 do precyzyjnego C1.</p>
            <div class="hero-actions">
              <button class="button green" type="button" data-open-lesson="${lesson.id}">Kontynuuj lekcję <span aria-hidden="true">→</span></button>
              <button class="button ghost-light" type="button" data-practice-tab="flashcards">Powtórz fiszki</button>
            </div>
          </div>
          <div class="hero-visual">
            <div class="daily-ring" style="--progress:${goalPercent}%" role="img" aria-label="Dzisiejszy cel: ${minutes} z ${goal} minut">
              <div class="ring-content"><strong>${minutes}</strong><span>z ${goal} minut</span><small>${goalPercent >= 100 ? "Cel osiągnięty!" : "Dzisiejszy cel"}</small></div>
            </div>
          </div>
        </section>

        <section class="stats-grid" aria-label="Najważniejsze statystyki">
          ${statCard("🔥", calculateStreak(), "dni z rzędu")}
          ${statCard("✓", `${complete}/${DATA.lessons.length}`, "ukończonych lekcji")}
          ${statCard("🧠", due, "fiszek do powtórki")}
          ${statCard("◎", `${exerciseAccuracy()}%`, "skuteczności ćwiczeń")}
        </section>

        <section class="section">
          <div class="section-header"><div><span class="eyebrow">Następny krok</span><h2>${lesson.title}</h2><p>${lesson.subtitle}</p></div><button class="text-button" type="button" data-nav="lessons">Wszystkie lekcje →</button></div>
          <div class="feature-card">
            <div>
              <div class="lesson-meta"><span>Lekcja ${lesson.unit}</span><span>${lesson.level}</span><span>${lesson.minutes} min</span></div>
              <h2>${lesson.readingTitle}</h2>
              <p>Tekst, praktyczna gramatyka, ${lesson.vocabulary.length} nowych wyrażeń i ${lesson.exercises.length} ćwiczeń z natychmiastową odpowiedzią.</p>
              <button class="button primary" type="button" data-open-lesson="${lesson.id}">Rozpocznij</button>
            </div>
            <div class="feature-badge" aria-hidden="true">${lesson.unit % 2 ? "✦" : "☘"}</div>
          </div>
        </section>

        <section class="section">
          <div class="section-header"><div><span class="eyebrow">Plan kursu</span><h2>Od B2 do C1</h2></div></div>
          <div class="lesson-grid">${DATA.lessons.slice(0, 4).map(lessonCard).join("")}</div>
        </section>
      </div>`;
  }

  function renderLessons() {
    const levels = ["all", "B2", "B2+", "C1"];
    const filtered = session.lessonFilter === "all" ? DATA.lessons : DATA.lessons.filter((lesson) => lesson.level === session.lessonFilter);
    return `
      <div class="page">
        <header class="page-heading">
          <div><span class="eyebrow">Program nauki</span><h1>Lekcje B2 → C1</h1><p>Każda lekcja łączy autentyczny tekst, gramatykę w kontekście, słownictwo i ćwiczenia.</p></div>
        </header>
        <div class="filters" aria-label="Filtr poziomu">
          ${levels.map((level) => `<button class="chip ${session.lessonFilter === level ? "active" : ""}" type="button" data-filter-level="${level}">${level === "all" ? "Wszystkie" : level}</button>`).join("")}
        </div>
        <div class="lesson-grid">${filtered.map(lessonCard).join("")}</div>
      </div>`;
  }

  function renderExercise(exercise, index) {
    const result = state.exerciseResults[exercise.id];
    const status = result ? (result.correct ? "correct" : "incorrect") : "";
    const savedValue = result?.value || "";
    const controls = exercise.type === "choice"
      ? `<div class="options">${exercise.options.map((option) => `<label class="option"><input type="radio" name="${exercise.id}" value="${escapeHtml(option)}" ${savedValue === option ? "checked" : ""}><span>${option}</span></label>`).join("")}</div><div class="text-answer"><button class="button small primary" type="button" data-check-exercise="${exercise.id}">Sprawdź</button></div>`
      : `<div class="text-answer"><input type="text" autocomplete="off" aria-label="Twoja odpowiedź" value="${escapeHtml(savedValue)}" placeholder="Wpisz odpowiedź…"><button class="button small primary" type="button" data-check-exercise="${exercise.id}">Sprawdź</button></div>`;
    const answer = exercise.displayAnswer || exercise.answer;
    return `
      <div class="exercise ${status}" data-exercise="${exercise.id}">
        <div class="exercise-head"><span class="exercise-number">${index + 1}</span><p class="exercise-prompt">${exercise.prompt}</p></div>
        ${controls}
        <div class="exercise-feedback"><strong>${result?.correct ? "Dobrze!" : "Poprawna odpowiedź: " + escapeHtml(answer)}</strong> ${exercise.explanation}</div>
      </div>`;
  }

  function renderLesson(id) {
    const lesson = DATA.lessons.find((item) => item.id === id);
    if (!lesson) return renderNotFound();
    const progress = lessonProgress(lesson);
    const completed = state.completedLessons.includes(lesson.id);
    return `
      <div class="page">
        <button class="back-button" type="button" data-nav="lessons">← Wszystkie lekcje</button>
        <header class="lesson-hero ${lesson.accent}">
          <div>
            <span class="eyebrow">Lekcja ${lesson.unit} · ${lesson.level} · ${lesson.minutes} min</span>
            <h1>${lesson.title}</h1>
            <p>${lesson.subtitle}</p>
            <div class="objectives">${lesson.objectives.map((objective) => `<span class="objective">${objective}</span>`).join("")}</div>
          </div>
          <div class="lesson-hero-number" aria-hidden="true">${lesson.unit}</div>
        </header>

        <div class="lesson-layout">
          <div class="lesson-content">
            <section class="content-block" id="reading">
              <div class="block-kicker">Reading</div><h2>${lesson.readingTitle}</h2>
              <div class="reading-text">${lesson.reading.map((paragraph) => `<p lang="en">${paragraph}</p>`).join("")}</div>
            </section>

            <section class="content-block" id="grammar">
              <div class="block-kicker">Grammar in context</div><h2>${lesson.grammar.title}</h2>
              <div class="grammar-box"><p>${lesson.grammar.intro}</p><div class="pattern-list">${lesson.grammar.patterns.map(([label, example]) => `<div class="pattern"><strong>${label}</strong><span lang="en">${example}</span></div>`).join("")}</div></div>
            </section>

            <section class="content-block" id="vocabulary">
              <div class="block-kicker">Vocabulary</div><h2>Słowa, które warto zapamiętać</h2>
              <div class="vocab-list">${lesson.vocabulary.map(([word, translation, example]) => `<article class="vocab-item"><div class="vocab-word"><strong lang="en">${word}</strong><span>${translation}</span></div><p lang="en">${example}</p></article>`).join("")}</div>
            </section>

            <section class="content-block" id="exercises">
              <div class="block-kicker">Practice</div><h2>Sprawdź się</h2><p>Odpowiedz i od razu zobacz wyjaśnienie. Możesz poprawiać odpowiedzi.</p>
              ${lesson.exercises.map(renderExercise).join("")}
            </section>
          </div>

          <aside class="lesson-sidebar">
            <div class="side-card">
              <h3>Postęp lekcji</h3>
              <div class="side-progress" aria-label="${progress.percent}% ukończonych ćwiczeń"><span style="width:${progress.percent}%"></span></div>
              <div class="side-note">${progress.solved} z ${progress.total} ćwiczeń rozwiązanych</div>
              <button class="button ${completed ? "secondary" : "green"} full-width" style="margin-top:16px" type="button" data-complete-lesson="${lesson.id}">${completed ? "✓ Lekcja ukończona" : "Oznacz jako ukończoną"}</button>
              <div class="side-links"><a href="#reading">Tekst</a><a href="#grammar">Gramatyka</a><a href="#vocabulary">Słownictwo</a><a href="#exercises">Ćwiczenia</a></div>
            </div>
          </aside>
        </div>
      </div>`;
  }

  function practiceTabs(active) {
    return `<div class="practice-tabs" role="tablist" aria-label="Rodzaj ćwiczeń">
      <button class="${active === "flashcards" ? "active" : ""}" type="button" data-practice-tab="flashcards">Fiszki</button>
      <button class="${active === "tests" ? "active" : ""}" type="button" data-practice-tab="tests">Testy</button>
      <button class="${active === "writing" ? "active" : ""}" type="button" data-practice-tab="writing">Writing</button>
    </div>`;
  }

  function renderFlashcards() {
    const due = dueFlashcards();
    const card = due[0];
    const all = allFlashcards();
    const mastered = Object.values(state.flashcards).filter((item) => (Number(item.repetitions) || 0) >= 3).length;
    if (!card) {
      return `${practiceTabs("flashcards")}<div class="empty-state"><div class="empty-state-icon">🌿</div><h2>Dzisiejsza powtórka gotowa!</h2><p>Wróć jutro — system sam wybierze słowa, które najlepiej teraz powtórzyć.</p><button class="button secondary" type="button" data-force-review>Ćwicz mimo to</button></div>`;
    }
    return `${practiceTabs("flashcards")}
      <div class="flashcard-area">
        <div class="flashcard">
          <span class="flashcard-label">${card.level} · słownictwo</span>
          <h2 lang="en">${card.word}</h2>
          ${session.revealedCard ? `<div class="flashcard-answer"><strong>${card.translation}</strong><p class="example" lang="en">${card.example}</p></div><div class="flashcard-actions"><button class="rating-button" type="button" data-rate-card="again" data-card="${card.id}">Jeszcze raz<span>za 10 min</span></button><button class="rating-button" type="button" data-rate-card="hard" data-card="${card.id}">Trudne<span>za 1 dzień</span></button><button class="rating-button" type="button" data-rate-card="good" data-card="${card.id}">Umiem<span>później</span></button><button class="rating-button" type="button" data-rate-card="easy" data-card="${card.id}">Łatwe<span>znacznie później</span></button></div>` : `<p class="example">Przypomnij sobie znaczenie i przykład użycia.</p><button class="button primary" style="margin-top:30px" type="button" data-reveal-card>Pokaż odpowiedź</button>`}
        </div>
        <aside class="review-summary">
          <div class="mini-card"><strong>${due.length}</strong><span>do powtórki</span></div>
          <div class="mini-card"><strong>${reviewedCardCount()}</strong><span>rozpoczętych</span></div>
          <div class="mini-card"><strong>${mastered}/${all.length}</strong><span>opanowanych</span></div>
        </aside>
      </div>`;
  }

  function renderTests() {
    return `${practiceTabs("tests")}<div class="test-list">${DATA.tests.map((test) => {
      const result = state.tests[test.id];
      return `<article class="test-card"><div class="test-card-top"><div class="test-icon" aria-hidden="true">📝</div>${result ? `<span class="score-pill">Najlepiej: ${result.best}/${result.total}</span>` : ""}</div><div class="lesson-meta" style="margin-top:17px"><span>Lekcje ${test.units}</span><span>${test.minutes} min</span><span>${test.questions.length} pytań</span></div><h2>${test.title}</h2><p>${test.subtitle}</p><button class="button primary" type="button" data-start-test="${test.id}">${result ? "Powtórz test" : "Rozpocznij test"}</button></article>`;
    }).join("")}</div>`;
  }

  function writingPrompt() {
    return DATA.writingPrompts.find((prompt) => prompt.id === session.selectedWriting) || DATA.writingPrompts[0];
  }

  function countWords(text) {
    const trimmed = String(text || "").trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }

  function renderWriting() {
    const prompt = writingPrompt();
    const draft = state.writingDrafts[prompt.id] || "";
    return `${practiceTabs("writing")}
      <div class="writing-layout">
        <div class="prompt-list">${DATA.writingPrompts.map((item) => `<button class="prompt-button ${item.id === prompt.id ? "active" : ""}" type="button" data-writing-prompt="${item.id}">${item.label}</button>`).join("")}</div>
        <section class="writing-panel">
          <span class="eyebrow">Writing practice</span><h2>${prompt.label}</h2>
          <div class="task-box" lang="en">${prompt.task}</div>
          <ul class="checklist">${prompt.checklist.map((item) => `<li>✓ ${item}</li>`).join("")}</ul>
          <label for="writing-draft"><strong>Twoja odpowiedź</strong></label>
          <textarea id="writing-draft" data-writing-draft="${prompt.id}" placeholder="Write your answer here…" lang="en">${escapeHtml(draft)}</textarea>
          <div class="editor-footer"><span class="word-count" id="word-count">${countWords(draft)} słów · zapis automatyczny</span><div class="editor-actions"><button class="button small secondary" type="button" data-copy-writing>Kopiuj odpowiedź</button><button class="button small green" type="button" data-open-chatgpt>Sprawdź w ChatGPT ↗</button></div></div>
        </section>
      </div>`;
  }

  function renderPractice(route) {
    const active = route.split("/")[1] || "flashcards";
    let content;
    if (active === "tests") content = renderTests();
    else if (active === "writing") content = renderWriting();
    else content = renderFlashcards();
    return `<div class="page"><header class="page-heading"><div><span class="eyebrow">Aktywna nauka</span><h1>Ćwicz i utrwalaj</h1><p>Powtórki dopasowują się do Twoich odpowiedzi, a testy pokazują, co już umiesz.</p></div></header>${content}</div>`;
  }

  function renderTest(id) {
    const test = DATA.tests.find((item) => item.id === id);
    if (!test) return renderNotFound();
    const previous = state.tests[id];
    return `<div class="page"><button class="back-button" type="button" data-practice-tab="tests">← Wszystkie testy</button><header class="page-heading"><div><span class="eyebrow">Lekcje ${test.units} · ${test.minutes} min</span><h1>${test.title}</h1><p>Wybierz jedną odpowiedź w każdym pytaniu. Wynik zapisze się na urządzeniu.</p></div></header>
      ${previous ? `<div class="test-result" style="margin-bottom:20px"><h2>Twój najlepszy wynik</h2><span class="test-score">${previous.best}/${previous.total}</span><p>Możesz rozwiązać test ponownie i poprawić rezultat.</p></div>` : ""}
      <form class="test-form" data-test-form="${test.id}">${test.questions.map((question, index) => `<fieldset class="test-question" data-test-question="${question.id}"><h3>${index + 1}. ${question.prompt}</h3><div class="options">${question.options.map((option) => `<label class="option"><input type="radio" name="${question.id}" value="${escapeHtml(option)}"><span>${option}</span></label>`).join("")}</div></fieldset>`).join("")}<button class="button primary" type="submit">Sprawdź cały test</button></form></div>`;
  }

  function lastSevenDays() {
    const days = [];
    const labels = ["ndz.", "pon.", "wt.", "śr.", "czw.", "pt.", "sob."];
    for (let offset = 6; offset >= 0; offset -= 1) {
      const date = new Date();
      date.setDate(date.getDate() - offset);
      days.push({ key: dateKey(date), label: labels[date.getDay()], minutes: Number(state.activity[dateKey(date)]) || 0 });
    }
    return days;
  }

  function renderProgress() {
    const complete = state.completedLessons.length;
    const percent = Math.round((complete / DATA.lessons.length) * 100);
    const days = lastSevenDays();
    const maxMinutes = Math.max(15, ...days.map((day) => day.minutes));
    const achievements = [
      ["🌱", "Pierwszy krok", "Ukończ pierwszą lekcję", complete >= 1],
      ["🔥", "Dobry rytm", "Ucz się 3 dni z rzędu", calculateStreak() >= 3],
      ["🧠", "Łowca słów", "Rozpocznij 20 fiszek", reviewedCardCount() >= 20],
      ["🎯", "Celność", "Osiągnij 80% w ćwiczeniach", exerciseAccuracy() >= 80 && Object.keys(state.exerciseResults).length >= 5],
      ["📝", "Sprawdzam się", "Ukończ test etapowy", Object.keys(state.tests).length >= 1],
      ["🏆", "Poziom C1", "Ukończ cały kurs", complete === DATA.lessons.length]
    ];
    return `<div class="page"><header class="page-heading"><div><span class="eyebrow">Twój rozwój</span><h1>Postępy</h1><p>Wszystkie dane są zapisane wyłącznie na tym urządzeniu.</p></div></header>
      <section class="stats-grid" aria-label="Statystyki kursu">${statCard("🔥", calculateStreak(), "dni z rzędu")}${statCard("✓", complete, "ukończonych lekcji")}${statCard("🧠", reviewedCardCount(), "poznanych fiszek")}${statCard("◎", `${exerciseAccuracy()}%`, "skuteczności")}</section>
      <section class="section progress-overview">
        <div class="progress-ring-card"><h3>Postęp kursu</h3><div class="course-ring" style="--course-progress:${percent}%"><div class="course-ring-content"><strong>${percent}%</strong><span>${complete}/${DATA.lessons.length} lekcji</span></div></div><button class="button secondary full-width" type="button" data-nav="lessons">Przejdź do lekcji</button></div>
        <div class="chart-card"><h3>Ostatnie 7 dni</h3><p>Minuty aktywnej nauki</p><div class="week-chart">${days.map((day) => `<div class="day-bar"><div class="bar-track" title="${day.minutes} min"><span class="bar-fill" style="height:${Math.max(3, Math.round((day.minutes / maxMinutes) * 100))}%"></span></div><span>${day.label}</span></div>`).join("")}</div></div>
      </section>
      <section class="section"><div class="section-header"><div><span class="eyebrow">Małe zwycięstwa</span><h2>Osiągnięcia</h2></div></div><div class="achievement-grid">${achievements.map(([icon, title, description, earned]) => `<article class="achievement ${earned ? "earned" : ""}"><span class="achievement-icon">${icon}</span><div><h3>${title}</h3><p>${earned ? "Zdobyte!" : description}</p></div></article>`).join("")}</div></section>
    </div>`;
  }

  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }

  function renderSettings() {
    return `<div class="page"><header class="page-heading"><div><span class="eyebrow">Twoja aplikacja</span><h1>Ustawienia</h1><p>Dostosuj cel, zainstaluj aplikację i zabezpiecz swoje postępy.</p></div></header>
      <div class="settings-grid">
        <section class="settings-card"><h2>Profil nauki</h2><p>Te informacje pozostają tylko na Twoim telefonie.</p><div class="setting-row"><div><label for="profile-name">Imię</label><small>Wyświetlane na ekranie startowym</small></div><input id="profile-name" type="text" maxlength="30" value="${escapeHtml(state.profile.name)}"></div><div class="setting-row"><div><label for="daily-goal">Dzienny cel</label><small>Minuty dziennie</small></div><input id="daily-goal" type="number" min="5" max="120" step="5" value="${Number(state.profile.dailyGoal) || 15}"></div></section>
        <section class="settings-card"><h2>Instalacja i offline</h2><p>Po instalacji Bloom English działa jak zwykła aplikacja i nie potrzebuje internetu do nauki.</p><span class="offline-badge">${navigator.onLine ? "Gotowa do działania offline" : "Pracujesz offline"}</span><div class="setting-row"><div><strong>${isStandalone() ? "Aplikacja zainstalowana" : "Dodaj ikonę do telefonu"}</strong><small>Android i iPhone</small></div><button class="button small ${isStandalone() ? "secondary" : "primary"}" type="button" data-install-app ${isStandalone() ? "disabled" : ""}>${isStandalone() ? "Gotowe ✓" : "Zainstaluj"}</button></div></section>
        <section class="settings-card wide"><h2>Kopia zapasowa postępów</h2><p>Przy zmianie telefonu lub czyszczeniu danych przeglądarki wyeksportuj kopię, a potem zaimportuj ją na nowym urządzeniu.</p><div class="privacy-note"><span aria-hidden="true">🔒</span><p>Nie wysyłamy danych na żaden serwer. Plik kopii trafia tylko do wybranego przez Ciebie miejsca.</p></div><div class="data-actions" style="margin-top:18px"><button class="button secondary" type="button" data-export>Eksportuj kopię</button><label class="button secondary" for="import-file">Importuj kopię</label><input class="file-input" id="import-file" type="file" accept="application/json,.json"><button class="button danger" type="button" data-reset-progress>Usuń postępy</button></div></section>
        <section class="settings-card wide"><h2>O aplikacji</h2><p>Bloom English nie zawiera reklam, abonamentu, płatnego API ani śledzenia. Kod i treść kursu działają lokalnie. Wersja 1.0.</p></section>
      </div>
    </div>`;
  }

  function renderNotFound() {
    return `<div class="page"><div class="empty-state"><div class="empty-state-icon">🧭</div><h1>Nie znaleziono tej strony</h1><p>Wróć na start i wybierz jedną z dostępnych lekcji.</p><button class="button primary" type="button" data-nav="start">Wróć na start</button></div></div>`;
  }

  function render() {
    const route = currentRoute();
    if (route === "start") app.innerHTML = renderStart();
    else if (route === "lessons") app.innerHTML = renderLessons();
    else if (route.startsWith("lesson/")) app.innerHTML = renderLesson(route.split("/")[1]);
    else if (route === "practice" || route.startsWith("practice/")) app.innerHTML = renderPractice(route);
    else if (route.startsWith("test/")) app.innerHTML = renderTest(route.split("/")[1]);
    else if (route === "progress") app.innerHTML = renderProgress();
    else if (route === "settings") app.innerHTML = renderSettings();
    else app.innerHTML = renderNotFound();
    setActiveNavigation(route);
    document.title = pageTitle(route);
  }

  function pageTitle(route) {
    if (route === "start") return "Bloom English — angielski B2–C1";
    if (route === "lessons") return "Lekcje — Bloom English";
    if (route.startsWith("lesson/")) return `${DATA.lessons.find((lesson) => lesson.id === route.split("/")[1])?.title || "Lekcja"} — Bloom English`;
    if (route.startsWith("practice") || route.startsWith("test/")) return "Ćwiczenia — Bloom English";
    if (route === "progress") return "Postępy — Bloom English";
    if (route === "settings") return "Ustawienia — Bloom English";
    return "Bloom English";
  }

  function normalizeAnswer(value) {
    return String(value || "")
      .trim()
      .toLocaleLowerCase("en")
      .replace(/[’‘]/g, "'")
      .replace(/[.!?]+$/g, "")
      .replace(/\s+/g, " ");
  }

  function findExercise(id) {
    for (const lesson of DATA.lessons) {
      const exercise = lesson.exercises.find((item) => item.id === id);
      if (exercise) return { exercise, lesson };
    }
    return null;
  }

  function checkExercise(id) {
    const found = findExercise(id);
    const element = document.querySelector(`[data-exercise="${id}"]`);
    if (!found || !element) return;
    const { exercise, lesson } = found;
    let value = "";
    if (exercise.type === "choice") value = element.querySelector(`input[name="${id}"]:checked`)?.value || "";
    else value = element.querySelector("input[type='text']")?.value || "";
    if (!String(value).trim()) {
      showToast("Najpierw wybierz lub wpisz odpowiedź.");
      return;
    }
    const accepted = Array.isArray(exercise.answer) ? exercise.answer : [exercise.answer];
    const correct = accepted.some((answer) => normalizeAnswer(answer) === normalizeAnswer(value));
    const previous = state.exerciseResults[id] || { attempts: 0, correctAttempts: 0 };
    state.exerciseResults[id] = {
      lessonId: lesson.id,
      value,
      correct,
      attempts: (Number(previous.attempts) || 0) + 1,
      correctAttempts: (Number(previous.correctAttempts) || 0) + (correct ? 1 : 0),
      updatedAt: new Date().toISOString()
    };
    addActivity(2);
    element.classList.toggle("correct", correct);
    element.classList.toggle("incorrect", !correct);
    const feedback = element.querySelector(".exercise-feedback");
    const displayAnswer = exercise.displayAnswer || accepted.join(" / ");
    feedback.innerHTML = `<strong>${correct ? "Dobrze!" : "Poprawna odpowiedź: " + escapeHtml(displayAnswer)}</strong> ${exercise.explanation}`;
    const progress = lessonProgress(lesson);
    const side = document.querySelector(".lesson-sidebar");
    if (side) {
      side.querySelector(".side-progress span").style.width = `${progress.percent}%`;
      side.querySelector(".side-note").textContent = `${progress.solved} z ${progress.total} ćwiczeń rozwiązanych`;
    }
    showToast(correct ? "Świetnie — poprawna odpowiedź!" : "Jeszcze nie. Sprawdź wyjaśnienie i spróbuj ponownie.");
  }

  function completeLesson(id) {
    if (state.completedLessons.includes(id)) {
      showToast("Ta lekcja jest już ukończona.");
      return;
    }
    state.completedLessons.push(id);
    addActivity(5);
    showToast("Lekcja ukończona — dobra robota!");
    render();
  }

  function rateCard(id, rating) {
    const current = state.flashcards[id] || { repetitions: 0, interval: 0, ease: 2.5 };
    let repetitions = Number(current.repetitions) || 0;
    let interval;
    let ease = Number(current.ease) || 2.5;
    if (rating === "again") {
      repetitions = 0;
      interval = 10 / (24 * 60);
      ease = Math.max(1.3, ease - 0.2);
    } else if (rating === "hard") {
      repetitions += 1;
      interval = Math.max(1, Number(current.interval) || 1);
      ease = Math.max(1.3, ease - 0.15);
    } else if (rating === "easy") {
      repetitions += 1;
      interval = repetitions === 1 ? 3 : Math.max(4, Math.round((Number(current.interval) || 2) * (ease + 0.35)));
      ease += 0.1;
    } else {
      repetitions += 1;
      interval = repetitions === 1 ? 1 : repetitions === 2 ? 3 : Math.max(4, Math.round((Number(current.interval) || 2) * ease));
    }
    state.flashcards[id] = { repetitions, interval, ease, lastRating: rating, lastReviewedAt: Date.now(), dueAt: Date.now() + interval * DAY };
    addActivity(1);
    session.revealedCard = false;
    render();
  }

  function submitTest(form) {
    const test = DATA.tests.find((item) => item.id === form.dataset.testForm);
    if (!test) return;
    const answers = {};
    let missing = 0;
    test.questions.forEach((question) => {
      answers[question.id] = form.querySelector(`input[name="${question.id}"]:checked`)?.value || "";
      if (!answers[question.id]) missing += 1;
    });
    if (missing) {
      showToast(`Uzupełnij jeszcze ${missing} ${missing === 1 ? "odpowiedź" : "odpowiedzi"}.`);
      return;
    }
    let score = 0;
    test.questions.forEach((question) => {
      const correct = answers[question.id] === question.answer;
      if (correct) score += 1;
      const element = form.querySelector(`[data-test-question="${question.id}"]`);
      element.classList.toggle("correct", correct);
      element.classList.toggle("incorrect", !correct);
      if (!correct) {
        const note = document.createElement("p");
        note.className = "exercise-feedback";
        note.style.display = "block";
        note.style.marginLeft = "0";
        note.innerHTML = `<strong>Poprawna odpowiedź: ${escapeHtml(question.answer)}</strong>`;
        element.appendChild(note);
      }
    });
    const previous = state.tests[test.id];
    state.tests[test.id] = { score, best: Math.max(score, Number(previous?.best) || 0), total: test.questions.length, attempts: (Number(previous?.attempts) || 0) + 1, date: new Date().toISOString() };
    addActivity(test.minutes);
    const percent = Math.round((score / test.questions.length) * 100);
    const result = document.createElement("div");
    result.className = "test-result";
    result.innerHTML = `<h2>${percent >= 80 ? "Świetny wynik!" : percent >= 60 ? "Dobry kierunek!" : "Warto jeszcze powtórzyć"}</h2><span class="test-score">${score}/${test.questions.length}</span><p>${percent}% poprawnych odpowiedzi. Wynik został zapisany.</p>`;
    form.prepend(result);
    form.querySelector("button[type='submit']").disabled = true;
    result.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function buildChatGptPrompt() {
    const prompt = writingPrompt();
    const draft = state.writingDrafts[prompt.id] || "";
    return `Jesteś nauczycielem języka angielskiego na poziomie C1. Oceń poniższą pracę.\n\nZadanie:\n${prompt.task}\n\nOdpowiedź ucznia:\n${draft}\n\nPodaj: 1) ocenę wykonania zadania, organizacji, słownictwa i gramatyki; 2) poprawione błędy z krótkim wyjaśnieniem po polsku; 3) trzy najważniejsze wskazówki; 4) poprawioną wersję tekstu. Nie zmieniaj sensu wypowiedzi.`;
  }

  async function copyText(text, successMessage) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (error) {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      document.execCommand("copy");
      helper.remove();
    }
    showToast(successMessage);
  }

  function exportProgress() {
    const payload = { app: "Bloom English", formatVersion: 1, exportedAt: new Date().toISOString(), data: state };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `bloom-english-kopia-${dateKey()}.json`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Kopia zapasowa została pobrana.");
  }

  function importProgress(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const payload = JSON.parse(reader.result);
        const imported = payload?.app === "Bloom English" ? payload.data : payload;
        if (!imported || typeof imported !== "object" || !imported.profile) throw new Error("invalid");
        state = {
          ...cloneDefault(),
          ...imported,
          profile: { ...defaultState.profile, ...(imported.profile || {}) },
          completedLessons: Array.isArray(imported.completedLessons) ? imported.completedLessons.filter((id) => DATA.lessons.some((lesson) => lesson.id === id)) : [],
          exerciseResults: imported.exerciseResults || {},
          flashcards: imported.flashcards || {},
          tests: imported.tests || {},
          activity: imported.activity || {},
          writingDrafts: imported.writingDrafts || {}
        };
        saveState();
        render();
        showToast("Kopia została poprawnie przywrócona.");
      } catch (error) {
        showToast("Ten plik nie jest prawidłową kopią Bloom English.");
      }
    };
    reader.readAsText(file);
  }

  async function installApp() {
    if (session.deferredInstall) {
      session.deferredInstall.prompt();
      await session.deferredInstall.userChoice;
      session.deferredInstall = null;
      return;
    }
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    document.querySelector("#install-instructions").innerHTML = isIOS
      ? `<p>Na iPhonie instalacja zajmuje chwilę:</p><ol><li>Otwórz tę stronę w <strong>Safari</strong>.</li><li>Dotknij ikony <strong>Udostępnij</strong> (kwadrat ze strzałką).</li><li>Wybierz <strong>Dodaj do ekranu początkowego</strong>.</li><li>Potwierdź przyciskiem <strong>Dodaj</strong>.</li></ol>`
      : `<p>Na Samsungu otwórz menu przeglądarki i wybierz:</p><ol><li>W Chrome: <strong>Zainstaluj aplikację</strong> lub <strong>Dodaj do ekranu głównego</strong>.</li><li>W Samsung Internet: menu <strong>☰</strong>, a następnie <strong>Dodaj stronę do → Ekran startowy</strong>.</li></ol>`;
    installDialog.showModal();
  }

  document.addEventListener("click", async (event) => {
    const nav = event.target.closest("[data-nav]");
    if (nav) {
      navigate(nav.dataset.nav);
      return;
    }
    const lesson = event.target.closest("[data-open-lesson]");
    if (lesson) {
      navigate(`lesson/${lesson.dataset.openLesson}`);
      return;
    }
    const filter = event.target.closest("[data-filter-level]");
    if (filter) {
      session.lessonFilter = filter.dataset.filterLevel;
      render();
      return;
    }
    const check = event.target.closest("[data-check-exercise]");
    if (check) {
      checkExercise(check.dataset.checkExercise);
      return;
    }
    const complete = event.target.closest("[data-complete-lesson]");
    if (complete) {
      completeLesson(complete.dataset.completeLesson);
      return;
    }
    const tab = event.target.closest("[data-practice-tab]");
    if (tab) {
      session.revealedCard = false;
      navigate(`practice/${tab.dataset.practiceTab}`);
      return;
    }
    if (event.target.closest("[data-reveal-card]")) {
      session.revealedCard = true;
      render();
      return;
    }
    if (event.target.closest("[data-force-review]")) {
      session.forceReview = true;
      render();
      return;
    }
    const rating = event.target.closest("[data-rate-card]");
    if (rating) {
      rateCard(rating.dataset.card, rating.dataset.rateCard);
      return;
    }
    const test = event.target.closest("[data-start-test]");
    if (test) {
      navigate(`test/${test.dataset.startTest}`);
      return;
    }
    const promptButton = event.target.closest("[data-writing-prompt]");
    if (promptButton) {
      session.selectedWriting = promptButton.dataset.writingPrompt;
      render();
      return;
    }
    if (event.target.closest("[data-copy-writing]")) {
      const draft = state.writingDrafts[writingPrompt().id] || "";
      if (!draft.trim()) showToast("Najpierw wpisz swoją odpowiedź.");
      else await copyText(draft, "Odpowiedź skopiowana.");
      return;
    }
    if (event.target.closest("[data-open-chatgpt]")) {
      const draft = state.writingDrafts[writingPrompt().id] || "";
      if (!draft.trim()) {
        showToast("Najpierw wpisz swoją odpowiedź.");
        return;
      }
      await copyText(buildChatGptPrompt(), "Polecenie i odpowiedź skopiowane. Wklej je w ChatGPT.");
      window.open("https://chatgpt.com/", "_blank", "noopener,noreferrer");
      return;
    }
    if (event.target.closest("[data-export]")) {
      exportProgress();
      return;
    }
    if (event.target.closest("[data-reset-progress]")) {
      if (window.confirm("Czy na pewno usunąć wszystkie postępy? Tej operacji nie można cofnąć bez kopii zapasowej.")) {
        state = cloneDefault();
        saveState();
        render();
        showToast("Postępy zostały usunięte.");
      }
      return;
    }
    if (event.target.closest("[data-install-app]")) {
      installApp();
      return;
    }
    if (event.target.closest("[data-close-dialog]")) installDialog.close();
  });

  document.addEventListener("submit", (event) => {
    const form = event.target.closest("[data-test-form]");
    if (!form) return;
    event.preventDefault();
    submitTest(form);
  });

  document.addEventListener("input", (event) => {
    if (event.target.matches("[data-writing-draft]")) {
      state.writingDrafts[event.target.dataset.writingDraft] = event.target.value;
      saveState();
      const counter = document.querySelector("#word-count");
      if (counter) counter.textContent = `${countWords(event.target.value)} słów · zapis automatyczny`;
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target.id === "profile-name") {
      state.profile.name = event.target.value.trim() || "Wiola";
      saveState();
      showToast("Imię zostało zapisane.");
    }
    if (event.target.id === "daily-goal") {
      state.profile.dailyGoal = Math.min(120, Math.max(5, Number(event.target.value) || 15));
      event.target.value = state.profile.dailyGoal;
      saveState();
      showToast("Dzienny cel został zapisany.");
    }
    if (event.target.id === "import-file") {
      importProgress(event.target.files?.[0]);
      event.target.value = "";
    }
  });

  window.addEventListener("hashchange", () => {
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    session.deferredInstall = event;
  });

  window.addEventListener("appinstalled", () => {
    session.deferredInstall = null;
    showToast("Bloom English jest już na Twoim ekranie głównym!");
    render();
  });

  window.addEventListener("offline", () => showToast("Tryb offline — możesz uczyć się dalej."));
  window.addEventListener("online", () => showToast("Połączenie z internetem przywrócone."));

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch((error) => console.warn("Service worker:", error)));
  }

  if (!location.hash) history.replaceState(null, "", "#start");
  render();
})();
