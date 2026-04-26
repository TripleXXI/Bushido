(() => {
  const STORAGE_KEY = "bushido-iphone-state-v1";
  const VERSION = 1;

  const COLORS = {
    red: "#be1f2b",
    gold: "#d0a84f",
    blue: "#8ba7c7",
    green: "#7aa082",
    orange: "#d28a3b",
    stone: "#a99a87"
  };

  const RANKS = [
    { k: "童", n: "Dō", ru: "Ученик", xp: 0, c: "#a99a87", d: "Ты вошёл на путь." },
    { k: "弟子", n: "Deshi", ru: "Послушник", xp: 500, c: "#d0a84f", d: "Ритм уже держит тебя." },
    { k: "武者", n: "Musha", ru: "Боец", xp: 1500, c: "#8ba7c7", d: "Воля стала практикой." },
    { k: "侍", n: "Samurai", ru: "Самурай", xp: 3500, c: "#be1f2b", d: "Ты служишь своему кодексу." },
    { k: "大名", n: "Daimyō", ru: "Владыка", xp: 6500, c: "#d0a84f", d: "Ты управляешь средой." },
    { k: "将軍", n: "Shōgun", ru: "Полководец", xp: 10000, c: "#d28a3b", d: "Внутренний хаос отступает." },
    { k: "帝", n: "Mikado", ru: "Император", xp: 15000, c: "#ffd979", d: "Путь стал твоей природой." }
  ];

  const CATEGORIES = [
    {
      id: "tai", k: "体", title: "Тело", color: COLORS.red, pillar: true,
      motto: "Без тела путь не выдержать",
      items: [
        ["sleep", "Сон 7-8 часов", 20, "Главная привычка восстановления."],
        ["water", "2 литра воды", 10, "Начни день с воды, а не с экрана."],
        ["exercise", "Тренировка или движение", 20, "Силовая, кардио, йога или прогулка."],
        ["food", "Чистое питание", 15, "Белок, овощи, минимум сахара."],
        ["walk", "8000-10000 шагов", 10, "Движение возвращает ясность."],
        ["cold", "Холодный душ", 10, "Короткий контакт с дискомфортом."],
        ["stretch", "Растяжка 10 минут", 5, "Сними напряжение перед сном."],
        ["sun", "15 минут дневного света", 10, "Свет держит ритм сна и энергии."]
      ]
    },
    {
      id: "kokoro", k: "心", title: "Разум", color: COLORS.blue, pillar: true,
      motto: "Спокойный ум режет точнее",
      items: [
        ["meditate", "Медитация 10 минут", 15, "Сиди спокойно и наблюдай."],
        ["journal", "Дневник утром", 10, "Мысли, намерение, главный фокус."],
        ["read", "Чтение 20 минут", 15, "Книга вместо шума."],
        ["phone", "Первый час без телефона", 15, "Сохрани внимание утром."],
        ["thanks", "Три благодарности", 10, "Назови то, что уже есть."],
        ["breathing", "Дыхательная практика", 5, "Пять минут ровного дыхания."],
        ["silence", "30 минут тишины", 10, "Без музыки, ленты и подкастов."],
        ["react", "Не реагировал на провокацию", 10, "Пауза сильнее импульса."]
      ]
    },
    {
      id: "chikara", k: "力", title: "Воля", color: COLORS.gold, pillar: true,
      motto: "Свобода начинается с дисциплины",
      items: [
        ["tasks", "Три главные задачи", 15, "Выбери до начала дня."],
        ["deep", "Глубокая работа 90 минут", 20, "Один блок без отвлечений."],
        ["bed", "Заправил кровать", 5, "Первая маленькая победа."],
        ["hard", "Сделал неприятное важное", 20, "То, что хотелось отложить."],
        ["noscroll", "Без бесцельного скролла", 15, "Открыл с целью, закрыл вовремя."],
        ["word", "Сдержал данное слово", 15, "Каждое обещание укрепляет образ себя."],
        ["focus", "Один таск за раз", 10, "Без прыжков между делами."],
        ["early", "Встал до 7:30", 15, "Утро задаёт тон."]
      ]
    },
    {
      id: "michi", k: "道", title: "Путь", color: COLORS.red, pillar: true,
      motto: "Знай зачем, и выдержишь как",
      items: [
        ["intention", "Утреннее намерение", 10, "Зачем этот день важен."],
        ["values", "Сверка с ценностями", 15, "Действовал ли я как свой человек."],
        ["stoic", "Что в моей власти", 10, "Отдели контроль от шума."],
        ["meaning", "Сделал важное лично мне", 15, "Не для лайков и оценки."],
        ["memento", "Memento mori", 10, "Помни о конечности и выбирай точнее."],
        ["legacy", "Шаг к долгому образу", 10, "Что останется после дня."]
      ]
    },
    {
      id: "bi", k: "美", title: "Облик", color: COLORS.stone, pillar: true,
      motto: "Внешнее поддерживает внутреннее",
      items: [
        ["posture", "Осанка", 10, "Плечи свободно, взгляд вперёд."],
        ["skin", "Уход за лицом", 5, "Умывание, увлажнение, SPF."],
        ["dress", "Одет выше ситуации", 10, "Собранность чувствуется телом."],
        ["hair", "Волосы и борода в порядке", 5, "Аккуратность без лишней драмы."],
        ["shoes", "Чистая обувь", 5, "Деталь, которую замечают."],
        ["voice", "Спокойный голос", 5, "Медленнее, ниже, яснее."]
      ]
    },
    {
      id: "kizuna", k: "縁", title: "Связи", color: COLORS.red, pillar: false,
      motto: "Связь нужно питать",
      items: [
        ["parents", "Звонок родителям", 25, "Коротко, но по-настоящему."],
        ["partner", "Время с партнёром", 25, "Без телефона и фона."],
        ["friend", "Встреча с другом", 20, "Лучше лично."],
        ["newperson", "Новое знакомство", 25, "Расширь круг."],
        ["thanks", "Сказал спасибо", 10, "Конкретно и вслух."],
        ["boundary", "Здоровая граница", 20, "Сказал нет там, где нужно."]
      ]
    },
    {
      id: "tomi", k: "富", title: "Финансы", color: COLORS.gold, pillar: false,
      motto: "Деньги служат свободе",
      items: [
        ["budget", "Проверил бюджет", 20, "Знай движение денег."],
        ["invest", "Перевёл в накопления", 25, "Заплати себе первым."],
        ["noimpulse", "Без импульсивных покупок", 15, "Пауза перед желанием."],
        ["learn", "Учился финансам", 15, "Книга, статья, разбор."],
        ["expenses", "Записал расходы", 10, "То, что измеряется, меняется."],
        ["income", "Шаг к доп. доходу", 25, "Маленький активный шаг."]
      ]
    },
    {
      id: "gyo", k: "業", title: "Карьера", color: COLORS.blue, pillar: false,
      motto: "Стань полезнее вчерашнего себя",
      items: [
        ["skill", "Час на ключевой навык", 25, "То, что повышает ценность."],
        ["feedback", "Запросил обратную связь", 20, "Спроси у того, кто видит."],
        ["network", "Полезный контакт", 20, "Письмо, кофе, звонок."],
        ["brand", "Портфолио или контент", 15, "Сделай работу видимой."],
        ["showcase", "Показал результат", 20, "Демо, отчёт, презентация."],
        ["mentor", "Совет от старшего", 25, "Сэкономь годы чужим опытом."]
      ]
    },
    {
      id: "so", k: "創", title: "Творчество", color: COLORS.orange, pillar: false,
      motto: "Создавай, не только потребляй",
      items: [
        ["create", "Создал что-то", 25, "Текст, фото, музыка, идея."],
        ["writing", "Писал", 20, "Письмо проясняет мышление."],
        ["art", "Практика искусства", 20, "Любая форма ремесла."],
        ["newdish", "Новое блюдо", 10, "Творчество в быту."],
        ["experiment", "Попробовал новое", 15, "Маленький эксперимент."]
      ]
    },
    {
      id: "susumu", k: "進", title: "Рост", color: "#ffd979", pillar: false,
      motto: "Рост требует столкновения",
      items: [
        ["book", "Глава из книги", 20, "Не урывками, а глубже."],
        ["fear", "Шаг через страх", 30, "Один честный шаг."],
        ["course", "Системное обучение", 15, "Курс, урок, практика."],
        ["reflect", "Обзор недели", 15, "Что сработало, что меняю."],
        ["goals", "Сверка с целями", 15, "Двигаюсь ли туда."],
        ["challenge", "Принял вызов", 25, "То, от чего хочется отказаться."]
      ]
    },
    {
      id: "yama", k: "山", title: "Среда", color: COLORS.green, pillar: false,
      motto: "Среда лепит характер",
      items: [
        ["nature", "Был на природе", 10, "Парк, лес, вода, небо."],
        ["declutter", "Разобрал пространство", 10, "Порядок снижает трение."],
        ["digital", "Очистил цифровое", 10, "Почта, файлы, подписки."],
        ["help", "Помог без выгоды", 20, "Честь в действии."],
        ["home", "Сделал дом лучше", 10, "Маленькая настройка среды."]
      ]
    }
  ].map((cat) => ({
    ...cat,
    items: cat.items.map(([id, title, xp, desc]) => ({ id, title, xp, desc, catId: cat.id }))
  }));

  const PRESETS = {
    novice: {
      title: "Начинающий",
      desc: "Мало пунктов, высокий шанс удержать.",
      daily: ["tai-sleep", "tai-water", "tai-walk", "kokoro-thanks", "chikara-bed", "chikara-tasks", "michi-intention"],
      weekly: ["kizuna-parents", "tomi-budget", "susumu-fear", "yama-help"]
    },
    warrior: {
      title: "Воин",
      desc: "Сбалансированный режим для ежедневного использования.",
      daily: [
        "tai-sleep", "tai-water", "tai-exercise", "tai-food", "tai-walk",
        "kokoro-meditate", "kokoro-read", "kokoro-phone", "kokoro-thanks",
        "chikara-tasks", "chikara-deep", "chikara-bed", "chikara-noscroll",
        "michi-intention", "michi-values", "bi-posture", "bi-dress"
      ],
      weekly: [
        "kizuna-parents", "kizuna-partner", "kizuna-friend", "tomi-budget",
        "tomi-invest", "gyo-skill", "gyo-feedback", "so-create",
        "susumu-book", "susumu-fear", "yama-nature", "yama-help"
      ]
    },
    master: {
      title: "Мастер",
      desc: "Максимальная программа. Подходит только если привычка уже есть.",
      daily: "ALL_PILLARS",
      weekly: "ALL_EXTRA"
    }
  };

  const app = document.getElementById("app");
  let state = loadState();
  const requestedView = new URLSearchParams(location.search).get("view");
  const allowedViews = ["home", "ritual", "codex", "stats", "arsenal", "path"];
  let view = state.onboarded ? (allowedViews.includes(requestedView) ? requestedView : "home") : "onboard";
  let selectedPreset = "warrior";
  let ritual = { items: [], index: 0, started: false };
  let searchQuery = "";
  let toastTimer = null;

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function localDate(date = new Date()) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function parseLocalDate(value) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day, 12, 0, 0);
  }

  function addDays(value, days) {
    const date = parseLocalDate(value);
    date.setDate(date.getDate() + days);
    return localDate(date);
  }

  function dayDiff(from, to) {
    return Math.round((parseLocalDate(to) - parseLocalDate(from)) / 86400000);
  }

  function weekStartOf(value) {
    const date = parseLocalDate(value);
    const day = date.getDay() || 7;
    date.setDate(date.getDate() - (day - 1));
    return localDate(date);
  }

  function buildModes(preset) {
    const modes = {};
    let daily = preset.daily;
    let weekly = preset.weekly;
    if (daily === "ALL_PILLARS") daily = CATEGORIES.filter((cat) => cat.pillar).flatMap((cat) => cat.items.map((item) => compound(cat.id, item.id)));
    if (weekly === "ALL_EXTRA") weekly = CATEGORIES.filter((cat) => !cat.pillar).flatMap((cat) => cat.items.map((item) => compound(cat.id, item.id)));
    daily.forEach((id) => { modes[id] = "daily"; });
    weekly.forEach((id) => { modes[id] = "weekly"; });
    return modes;
  }

  function initialState() {
    const today = localDate();
    return {
      version: VERSION,
      onboarded: false,
      preset: null,
      modes: {},
      xp: 0,
      streak: 0,
      freezes: 2,
      targetPct: 0.6,
      date: today,
      weekStart: weekStartOf(today),
      checked: {},
      weeklyChecked: {},
      note: "",
      history: []
    };
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return normalizeState(saved || initialState());
    } catch {
      return initialState();
    }
  }

  function normalizeState(next) {
    const base = initialState();
    const merged = { ...base, ...next };
    merged.modes = merged.modes || {};
    merged.checked = merged.checked || {};
    merged.weeklyChecked = merged.weeklyChecked || {};
    merged.history = Array.isArray(merged.history) ? merged.history : [];
    merged.freezes = Number.isFinite(merged.freezes) ? merged.freezes : 2;
    merged.targetPct = Number.isFinite(merged.targetPct) ? merged.targetPct : 0.6;
    return rollDate(merged);
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function rollDate(next) {
    const today = localDate();
    const currentWeek = weekStartOf(today);
    if (next.date !== today) {
      const diff = Math.max(1, dayDiff(next.date, today));
      const active = getDailyItems(next).length;
      const done = countDone(next);
      const dayXp = getDailyXp(next);
      if (active > 0 || done > 0 || next.note) {
        next.history = pushHistory(next.history, {
          date: next.date,
          done,
          total: active,
          xp: dayXp,
          note: next.note || ""
        });
      }

      const required = requiredForStreak(active, next.targetPct);
      const enough = active > 0 && done >= required;
      if (diff === 1) {
        if (enough) next.streak += 1;
        else if (next.freezes > 0) next.freezes -= 1;
        else next.streak = 0;
      } else {
        const missed = diff - 1;
        if (enough && next.freezes >= missed) {
          next.freezes -= missed;
          next.streak += 1;
        } else {
          next.streak = 0;
          next.freezes = Math.max(0, next.freezes - missed);
        }
      }

      next.date = today;
      next.checked = {};
      next.note = "";
    }
    if (next.weekStart !== currentWeek) {
      next.weekStart = currentWeek;
      next.weeklyChecked = {};
      next.freezes = 2;
    }
    return next;
  }

  function pushHistory(history, entry) {
    const filtered = history.filter((item) => item.date !== entry.date);
    return [...filtered, entry].sort((a, b) => a.date.localeCompare(b.date)).slice(-90);
  }

  function compound(catId, itemId) {
    return `${catId}-${itemId}`;
  }

  function dailyKey(catId, itemId) {
    return `${catId}|${itemId}`;
  }

  function findCategory(catId) {
    return CATEGORIES.find((cat) => cat.id === catId);
  }

  function findHabitByCompound(key) {
    const dash = key.indexOf("-");
    const catId = key.slice(0, dash);
    const itemId = key.slice(dash + 1);
    const cat = findCategory(catId);
    const habit = cat?.items.find((item) => item.id === itemId);
    return habit ? { cat, habit } : null;
  }

  function allHabits() {
    return CATEGORIES.flatMap((cat) => cat.items.map((habit) => ({ ...habit, cat })));
  }

  function getDailyItems(source = state) {
    return allHabits().filter(({ cat, id }) => source.modes[compound(cat.id, id)] === "daily");
  }

  function getWeeklyItems(source = state) {
    return allHabits().filter(({ cat, id }) => source.modes[compound(cat.id, id)] === "weekly");
  }

  function isDailyDone(source, habit) {
    return !!source.checked[dailyKey(habit.cat.id, habit.id)];
  }

  function isWeeklyDone(source, habit) {
    return !!source.weeklyChecked[compound(habit.cat.id, habit.id)];
  }

  function countDone(source = state) {
    return getDailyItems(source).filter((habit) => isDailyDone(source, habit)).length;
  }

  function countWeeklyDone(source = state) {
    return getWeeklyItems(source).filter((habit) => isWeeklyDone(source, habit)).length;
  }

  function getDailyXp(source = state) {
    return getDailyItems(source).reduce((sum, habit) => sum + (isDailyDone(source, habit) ? habit.xp : 0), 0);
  }

  function requiredForStreak(active, targetPct = state.targetPct) {
    if (!active) return 0;
    return Math.max(1, Math.min(active, Math.ceil(active * targetPct)));
  }

  function getRank(xp) {
    let rank = RANKS[0];
    let index = 0;
    RANKS.forEach((item, i) => {
      if (xp >= item.xp) {
        rank = item;
        index = i;
      }
    });
    const next = RANKS[index + 1] || null;
    const pct = next ? Math.min(100, ((xp - rank.xp) / (next.xp - rank.xp)) * 100) : 100;
    return { rank, next, index, pct };
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function pct(done, total) {
    return total ? Math.round((done / total) * 100) : 0;
  }

  function render() {
    state = rollDate(state);
    saveState();

    if (!state.onboarded) {
      app.innerHTML = renderOnboarding();
      bindDynamicInputs();
      return;
    }

    const body = view === "home" ? renderHome()
      : view === "ritual" ? renderRitual()
      : view === "codex" ? renderCodex()
      : view === "stats" ? renderStats()
      : view === "arsenal" ? renderArsenal()
      : view === "path" ? renderPath()
      : view.startsWith("cat:") ? renderCategory(view.slice(4))
      : renderHome();

    app.innerHTML = `${body}${view === "ritual" ? "" : renderTabs()}`;
    bindDynamicInputs();
  }

  function renderOnboarding() {
    const presetCards = Object.entries(PRESETS).map(([key, preset]) => {
      const modes = buildModes(preset);
      const daily = Object.values(modes).filter((mode) => mode === "daily").length;
      const weekly = Object.values(modes).filter((mode) => mode === "weekly").length;
      return `
        <button class="onboard-card ${selectedPreset === key ? "selected" : ""}" data-preset="${key}">
          <b>${escapeHtml(preset.title)}</b>
          <span>${escapeHtml(preset.desc)}</span>
          <span>${daily} ежедневных · ${weekly} недельных</span>
        </button>
      `;
    }).join("");

    return `
      <main class="onboard">
        <section class="onboard-head">
          <div class="seal">道</div>
          <h1>Bushido</h1>
          <p>Личный ритуал привычек для iPhone. Короткий день, честные отметки, видимый путь.</p>
        </section>
        <section class="habit-list">${presetCards}</section>
        <button class="primary-btn" data-action="finish-onboarding">Начать путь</button>
      </main>
    `;
  }

  function renderHome() {
    const dailyItems = getDailyItems();
    const weeklyItems = getWeeklyItems();
    const done = countDone();
    const required = requiredForStreak(dailyItems.length);
    const weeklyDone = countWeeklyDone();
    const dayXp = getDailyXp();
    const { rank, next, pct: rankPct } = getRank(state.xp);
    const nextText = next ? `${next.n}: ${Math.max(0, next.xp - state.xp)} XP` : "Предел достигнут";
    const nextHabits = dailyItems.filter((habit) => !isDailyDone(state, habit)).slice(0, 4);
    const focus = nextHabits.length ? nextHabits.map(renderHabitRow).join("") : `<div class="history-row"><b>День закрыт</b><span>${done}/${dailyItems.length}</span></div>`;

    return `
      <main class="screen">
        <section class="hero-band">
          <div class="seal" style="color:${rank.c}">${rank.k}</div>
          <div class="rank-name">${escapeHtml(rank.n)}</div>
          <div class="rank-sub">${escapeHtml(rank.ru)} · ${escapeHtml(rank.d)}</div>
          <div class="progress-line" style="--value:${rankPct}%"><span></span></div>
          <div class="progress-meta"><span>${state.xp} XP</span><span>${escapeHtml(nextText)}</span></div>
        </section>

        <section class="metric-grid">
          <div class="metric"><strong>${state.streak}</strong><span>серия</span></div>
          <div class="metric"><strong>${state.freezes}</strong><span>защиты</span></div>
          <div class="metric"><strong>${done}/${dailyItems.length}</strong><span>сегодня</span></div>
          <div class="metric"><strong>+${dayXp}</strong><span>XP дня</span></div>
        </section>

        <button class="primary-btn" data-action="start-ritual">⚔ Вечерний ритуал</button>

        <div class="section-title">Следующие шаги · нужно ${required}</div>
        <section class="habit-list">${focus}</section>

        <div class="section-title">Опоры дня</div>
        <section class="category-grid">
          ${CATEGORIES.filter((cat) => cat.pillar).map(renderCategoryCard).join("")}
        </section>

        <div class="section-title">Неделя и путь</div>
        <section class="action-grid">
          <button class="action-card" data-nav="codex"><b>掟 Кодекс</b><span>${weeklyDone}/${weeklyItems.length} за неделю</span></button>
          <button class="action-card" data-nav="path"><b>道 Путь</b><span>ранг ${getRank(state.xp).index + 1}/${RANKS.length}</span></button>
        </section>
      </main>
    `;
  }

  function renderCategoryCard(cat) {
    const active = cat.items.filter((item) => state.modes[compound(cat.id, item.id)] === "daily");
    const done = active.filter((item) => state.checked[dailyKey(cat.id, item.id)]).length;
    return `
      <button class="category-card" style="--cat:${cat.color}" data-cat="${cat.id}">
        <div class="cat-symbol">${cat.k}</div>
        <div class="cat-title">${escapeHtml(cat.title)}</div>
        <div class="cat-count">${active.length ? `${done}/${active.length}` : "не выбрано"}</div>
        <div class="cat-bar" style="--value:${pct(done, active.length)}%"><span></span></div>
      </button>
    `;
  }

  function renderHabitRow(habit) {
    const done = isDailyDone(state, habit);
    return `
      <button class="habit-row ${done ? "done" : ""}" data-daily="${habit.cat.id}|${habit.id}">
        <span class="check">${done ? "✓" : ""}</span>
        <span>
          <span class="habit-title">${escapeHtml(habit.title)}</span>
          <span class="habit-desc">${escapeHtml(habit.desc)}</span>
        </span>
        <span class="xp">+${habit.xp}</span>
      </button>
    `;
  }

  function renderCategory(catId) {
    const cat = findCategory(catId);
    if (!cat) return renderHome();
    const rows = cat.items.map((item) => {
      const mode = state.modes[compound(cat.id, item.id)];
      const habit = { ...item, cat };
      if (mode !== "daily") {
        return `
          <div class="habit-row" style="opacity:0.46">
            <span class="check"></span>
            <span>
              <span class="habit-title">${escapeHtml(item.title)}</span>
              <span class="habit-desc">${mode === "weekly" ? "В кодексе недели" : "Не активна"} · ${escapeHtml(item.desc)}</span>
            </span>
            <span class="xp">+${item.xp}</span>
          </div>
        `;
      }
      return renderHabitRow(habit);
    }).join("");

    return `
      <main class="screen">
        <header class="topbar">
          <button class="icon-btn" data-nav="home">‹</button>
          <div class="topbar-title">${escapeHtml(cat.title)}</div>
          <button class="icon-btn" data-nav="arsenal">⚙</button>
        </header>
        <section class="hero-band">
          <div class="seal" style="color:${cat.color}">${cat.k}</div>
          <div class="rank-name">${escapeHtml(cat.title)}</div>
          <div class="rank-sub">${escapeHtml(cat.motto)}</div>
        </section>
        <section class="habit-list">${rows}</section>
      </main>
    `;
  }

  function startRitual() {
    const items = getDailyItems().sort((a, b) => Number(isDailyDone(state, a)) - Number(isDailyDone(state, b)));
    ritual = { items, index: 0, started: true };
    view = "ritual";
    render();
  }

  function renderRitual() {
    if (!ritual.started) {
      const items = getDailyItems().sort((a, b) => Number(isDailyDone(state, a)) - Number(isDailyDone(state, b)));
      ritual = { items, index: 0, started: true };
    }
    const total = ritual.items.length;
    if (!total) {
      return `
        <main class="screen no-tabs">
          <header class="topbar"><button class="icon-btn" data-nav="home">×</button><div class="topbar-title">Ритуал</div></header>
          <section class="ritual-card"><div class="ritual-symbol" style="--cat:${COLORS.stone}">○</div><div class="ritual-title">Нет ежедневных привычек</div><div class="ritual-desc">Выбери привычки в арсенале.</div></section>
          <button class="primary-btn" data-nav="arsenal">Открыть арсенал</button>
        </main>
      `;
    }
    if (ritual.index >= total) return renderRitualSummary();
    const habit = ritual.items[ritual.index];
    const done = isDailyDone(state, habit);
    const completed = countDone();
    return `
      <main class="screen no-tabs">
        <header class="topbar">
          <button class="icon-btn" data-action="end-ritual">×</button>
          <div class="topbar-title">Ритуал · ${ritual.index + 1}/${total}</div>
          <button class="icon-btn" data-action="ritual-prev">‹</button>
        </header>
        <div class="progress-line" style="--value:${pct(ritual.index, total)}%"><span></span></div>
        <section class="ritual-card">
          <div class="ritual-symbol" style="--cat:${habit.cat.color}">${habit.cat.k}</div>
          <div class="rank-sub">${escapeHtml(habit.cat.title)}</div>
          <div class="ritual-title">${escapeHtml(habit.title)}</div>
          <div class="ritual-desc">${escapeHtml(habit.desc)}</div>
          <div class="metric-grid" style="width:100%;max-width:340px;margin-top:26px">
            <div class="metric"><strong>${completed}</strong><span>готово</span></div>
            <div class="metric"><strong>${requiredForStreak(total)}</strong><span>серия</span></div>
            <div class="metric"><strong>${state.streak}</strong><span>дней</span></div>
            <div class="metric"><strong>+${habit.xp}</strong><span>XP</span></div>
          </div>
        </section>
        <section class="ritual-actions">
          <button class="ghost-btn" data-action="ritual-skip">Пропустить</button>
          <button class="ghost-btn" data-daily="${habit.cat.id}|${habit.id}">${done ? "Отменить" : "Отметить"}</button>
          <button class="primary-btn" data-action="ritual-done">${done ? "Дальше" : "Готово"}</button>
        </section>
      </main>
    `;
  }

  function renderRitualSummary() {
    const daily = getDailyItems();
    const done = countDone();
    const dayXp = getDailyXp();
    const required = requiredForStreak(daily.length);
    const title = done >= required ? "Кодекс дня выдержан" : done > 0 ? "День был неровным" : "Завтра начни малым";
    const body = done >= required
      ? "Серия будет защищена при следующем открытии дня. Заверши короткой записью."
      : "Отметь честно, что произошло. Завтра достаточно вернуться к одному шагу.";

    return `
      <main class="screen no-tabs">
        <header class="topbar">
          <button class="icon-btn" data-nav="home">×</button>
          <div class="topbar-title">Сверка дня</div>
        </header>
        <section class="ritual-card" style="min-height:auto;padding-top:34px">
          <div class="ritual-symbol" style="--cat:${done >= required ? COLORS.gold : COLORS.stone}">円</div>
          <div class="ritual-title">${title}</div>
          <div class="ritual-desc">${body}</div>
        </section>
        <section class="metric-grid">
          <div class="metric"><strong>${done}/${daily.length}</strong><span>выполнено</span></div>
          <div class="metric"><strong>+${dayXp}</strong><span>XP</span></div>
          <div class="metric"><strong>${required}</strong><span>нужно</span></div>
          <div class="metric"><strong>${state.freezes}</strong><span>защиты</span></div>
        </section>
        <div class="section-title">Запись дня</div>
        <textarea class="note" id="daily-note" maxlength="500" placeholder="Что сегодня сработало?"></textarea>
        <button class="primary-btn" style="margin-top:12px" data-action="save-note">Закрыть день</button>
      </main>
    `;
  }

  function renderCodex() {
    const weekly = getWeeklyItems();
    const grouped = CATEGORIES.map((cat) => ({
      cat,
      items: weekly.filter((habit) => habit.cat.id === cat.id)
    })).filter((group) => group.items.length);

    return `
      <main class="screen">
        <header class="topbar">
          <div class="topbar-title">Кодекс недели</div>
          <button class="icon-btn" data-nav="arsenal">⚙</button>
        </header>
        <section class="metric-grid">
          <div class="metric"><strong>${countWeeklyDone()}</strong><span>готово</span></div>
          <div class="metric"><strong>${weekly.length}</strong><span>в кодексе</span></div>
          <div class="metric"><strong>${state.freezes}</strong><span>защиты</span></div>
          <div class="metric"><strong>${state.weekStart.slice(5)}</strong><span>неделя</span></div>
        </section>
        ${weekly.length ? grouped.map(renderWeeklyGroup).join("") : `<div class="history-row"><b>Кодекс пуст</b><span>Арсенал</span></div>`}
      </main>
    `;
  }

  function renderWeeklyGroup(group) {
    return `
      <div class="section-title">${group.cat.k} ${escapeHtml(group.cat.title)}</div>
      <section class="habit-list">
        ${group.items.map((habit) => {
          const done = isWeeklyDone(state, habit);
          return `
            <button class="habit-row ${done ? "done" : ""}" data-weekly="${habit.cat.id}-${habit.id}">
              <span class="check">${done ? "✓" : ""}</span>
              <span>
                <span class="habit-title">${escapeHtml(habit.title)}</span>
                <span class="habit-desc">${escapeHtml(habit.desc)}</span>
              </span>
              <span class="xp">+${habit.xp}</span>
            </button>
          `;
        }).join("")}
      </section>
    `;
  }

  function renderStats() {
    const todayEntry = {
      date: state.date,
      done: countDone(),
      total: getDailyItems().length,
      xp: getDailyXp(),
      note: state.note || ""
    };
    const entries = pushHistory(state.history, todayEntry).slice(-14);
    const bars = entries.map((entry) => {
      const value = entry.total ? entry.done / entry.total : 0;
      const cls = value >= 0.7 ? "good" : value >= 0.4 ? "mid" : "low";
      const height = Math.max(8, Math.round(value * 112));
      return `<div class="bar ${cls}" title="${entry.date}: ${entry.done}/${entry.total}" style="height:${height}px"></div>`;
    }).join("");

    return `
      <main class="screen">
        <header class="topbar">
          <div class="topbar-title">Статистика</div>
          <button class="icon-btn" data-nav="path">道</button>
        </header>
        <section class="metric-grid">
          <div class="metric"><strong>${state.xp}</strong><span>XP всего</span></div>
          <div class="metric"><strong>${state.streak}</strong><span>серия</span></div>
          <div class="metric"><strong>${state.history.length}</strong><span>дней</span></div>
          <div class="metric"><strong>${Math.round(state.targetPct * 100)}%</strong><span>норма</span></div>
        </section>
        <div class="section-title">Последние 14 дней</div>
        <section class="history-chart">${bars}</section>
        <div class="section-title">Журнал</div>
        <section class="history-list">
          ${entries.slice().reverse().map((entry) => `
            <div class="history-row"><b>${entry.date.slice(5)}</b><span>${entry.done}/${entry.total} · +${entry.xp}</span></div>
          `).join("")}
        </section>
        <div class="section-title">Данные</div>
        <section class="habit-list">
          <button class="ghost-btn" data-action="export-data">Экспорт JSON</button>
          <button class="ghost-btn" data-action="import-data">Импорт JSON</button>
          <button class="danger-btn" data-action="reset-data">Сбросить всё</button>
          <input class="file-input" id="import-file" type="file" accept="application/json,.json" />
        </section>
      </main>
    `;
  }

  function renderPath() {
    const { index } = getRank(state.xp);
    return `
      <main class="screen">
        <header class="topbar">
          <button class="icon-btn" data-nav="home">‹</button>
          <div class="topbar-title">Путь рангов</div>
        </header>
        <section class="path-list">
          ${RANKS.map((rank, i) => `
            <div class="path-step ${state.xp >= rank.xp ? "reached" : ""} ${i === index ? "current" : ""}" style="--rank:${rank.c}">
              <div class="path-badge">${rank.k}</div>
              <div>
                <div class="habit-title">${escapeHtml(rank.n)} · ${escapeHtml(rank.ru)}</div>
                <div class="habit-desc">${escapeHtml(rank.d)}</div>
                <div class="xp">${i === index ? "Текущий" : `${rank.xp} XP`}</div>
              </div>
            </div>
          `).join("")}
        </section>
      </main>
    `;
  }

  function renderArsenal() {
    const q = searchQuery.trim().toLowerCase();
    const dailyCount = Object.values(state.modes).filter((mode) => mode === "daily").length;
    const weeklyCount = Object.values(state.modes).filter((mode) => mode === "weekly").length;
    const groups = CATEGORIES.map((cat) => {
      const items = cat.items.filter((item) => {
        if (!q) return true;
        return `${cat.title} ${item.title} ${item.desc}`.toLowerCase().includes(q);
      });
      return { cat, items };
    }).filter((group) => group.items.length);

    return `
      <main class="screen">
        <header class="topbar">
          <div class="topbar-title">Арсенал</div>
          <button class="icon-btn" data-action="quick-warrior">↻</button>
        </header>
        <section class="metric-grid">
          <div class="metric"><strong>${dailyCount}</strong><span>день</span></div>
          <div class="metric"><strong>${weeklyCount}</strong><span>неделя</span></div>
          <div class="metric"><strong>${getDailyItems().length}</strong><span>ритуал</span></div>
          <div class="metric"><strong>${Math.round(state.targetPct * 100)}%</strong><span>серия</span></div>
        </section>
        <input id="arsenal-search" class="search" value="${escapeHtml(searchQuery)}" placeholder="Найти привычку" />
        <div class="section-title">Норма серии</div>
        <section class="segmented" data-target-pct>
          ${[0.4, 0.6, 0.8].map((value) => `
            <button class="seg-btn ${state.targetPct === value ? "active week" : ""}" data-target="${value}">${Math.round(value * 100)}%</button>
          `).join("")}
        </section>
        ${groups.map(renderArsenalGroup).join("")}
      </main>
    `;
  }

  function renderArsenalGroup(group) {
    return `
      <div class="section-title">${group.cat.k} ${escapeHtml(group.cat.title)}</div>
      <section class="habit-list">
        ${group.items.map((item) => {
          const key = compound(group.cat.id, item.id);
          const mode = state.modes[key] || "off";
          return `
            <div class="settings-row">
              <div>
                <div class="habit-title">${escapeHtml(item.title)} <span class="xp">+${item.xp}</span></div>
                <div class="habit-desc">${escapeHtml(item.desc)}</div>
              </div>
              <div class="segmented">
                <button class="seg-btn off ${mode === "off" ? "active" : ""}" data-mode="${key}:off">—</button>
                <button class="seg-btn day ${mode === "daily" ? "active" : ""}" data-mode="${key}:daily">⚔</button>
                <button class="seg-btn week ${mode === "weekly" ? "active" : ""}" data-mode="${key}:weekly">掟</button>
              </div>
            </div>
          `;
        }).join("")}
      </section>
    `;
  }

  function renderTabs() {
    const tabs = [
      ["home", "⌂", "День"],
      ["ritual", "⚔", "Ритуал"],
      ["codex", "掟", "Кодекс"],
      ["stats", "▥", "Итоги"],
      ["arsenal", "⚙", "Арсенал"]
    ];
    return `
      <nav class="tabs">
        ${tabs.map(([id, icon, label]) => `
          <button class="tab ${view === id || (id === "home" && view.startsWith("cat:")) ? "active" : ""}" data-nav="${id}">
            <i>${icon}</i><span>${label}</span>
          </button>
        `).join("")}
      </nav>
    `;
  }

  function toggleDaily(key) {
    const [catId, itemId] = key.split("|");
    const found = findHabitByCompound(compound(catId, itemId));
    if (!found || state.modes[compound(catId, itemId)] !== "daily") return;
    const checkedKey = dailyKey(catId, itemId);
    const was = !!state.checked[checkedKey];
    if (was) {
      delete state.checked[checkedKey];
      state.xp = Math.max(0, state.xp - found.habit.xp);
    } else {
      state.checked[checkedKey] = true;
      state.xp += found.habit.xp;
      showToast(`+${found.habit.xp} XP`);
    }
    saveState();
    render();
  }

  function toggleWeekly(key) {
    const found = findHabitByCompound(key);
    if (!found || state.modes[key] !== "weekly") return;
    const was = !!state.weeklyChecked[key];
    if (was) {
      delete state.weeklyChecked[key];
      state.xp = Math.max(0, state.xp - found.habit.xp);
    } else {
      state.weeklyChecked[key] = true;
      state.xp += found.habit.xp;
      showToast(`+${found.habit.xp} XP`);
    }
    saveState();
    render();
  }

  function setMode(payload) {
    const [key, mode] = payload.split(":");
    const found = findHabitByCompound(key);
    if (!found) return;
    const oldMode = state.modes[key] || "off";
    if (oldMode === "daily") {
      const dKey = dailyKey(found.cat.id, found.habit.id);
      if (state.checked[dKey]) {
        delete state.checked[dKey];
        state.xp = Math.max(0, state.xp - found.habit.xp);
      }
    }
    if (oldMode === "weekly" && state.weeklyChecked[key]) {
      delete state.weeklyChecked[key];
      state.xp = Math.max(0, state.xp - found.habit.xp);
    }
    if (mode === "off") delete state.modes[key];
    else state.modes[key] = mode;
    saveState();
    render();
  }

  function finishOnboarding() {
    const preset = PRESETS[selectedPreset];
    state = {
      ...initialState(),
      onboarded: true,
      preset: selectedPreset,
      modes: buildModes(preset)
    };
    view = "home";
    saveState();
    render();
  }

  function saveNote() {
    const input = document.getElementById("daily-note");
    state.note = input ? input.value.trim() : "";
    ritual = { items: [], index: 0, started: false };
    view = "home";
    saveState();
    render();
  }

  function exportData() {
    const payload = JSON.stringify({ exportedAt: new Date().toISOString(), state }, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bushido-backup-${state.date}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Экспорт готов");
  }

  function importData(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = normalizeState(parsed.state || parsed);
        state.onboarded = true;
        view = "home";
        saveState();
        render();
        showToast("Данные импортированы");
      } catch {
        showToast("Не удалось импортировать");
      }
    };
    reader.readAsText(file);
  }

  function resetData() {
    if (!confirm("Сбросить Bushido и удалить локальные данные?")) return;
    state = initialState();
    view = "onboard";
    selectedPreset = "warrior";
    localStorage.removeItem(STORAGE_KEY);
    render();
  }

  function showToast(text) {
    clearTimeout(toastTimer);
    const old = document.querySelector(".toast");
    if (old) old.remove();
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = text;
    document.body.appendChild(node);
    toastTimer = setTimeout(() => node.remove(), 1300);
  }

  function bindDynamicInputs() {
    const search = document.getElementById("arsenal-search");
    if (search) {
      search.addEventListener("input", (event) => {
        searchQuery = event.target.value;
        render();
        const restored = document.getElementById("arsenal-search");
        if (restored) {
          restored.focus();
          restored.selectionStart = restored.value.length;
        }
      });
    }
    const file = document.getElementById("import-file");
    if (file) {
      file.addEventListener("change", (event) => importData(event.target.files[0]));
    }
  }

  app.addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target) return;

    const nav = target.dataset.nav;
    if (nav) {
      if (nav === "ritual") startRitual();
      else {
        view = nav;
        ritual = nav === "home" ? { items: [], index: 0, started: false } : ritual;
        render();
      }
      return;
    }

    if (target.dataset.cat) {
      view = `cat:${target.dataset.cat}`;
      render();
      return;
    }

    if (target.dataset.daily) {
      toggleDaily(target.dataset.daily);
      return;
    }

    if (target.dataset.weekly) {
      toggleWeekly(target.dataset.weekly);
      return;
    }

    if (target.dataset.mode) {
      setMode(target.dataset.mode);
      return;
    }

    if (target.dataset.preset) {
      selectedPreset = target.dataset.preset;
      render();
      return;
    }

    if (target.dataset.target) {
      state.targetPct = Number(target.dataset.target);
      saveState();
      render();
      return;
    }

    const action = target.dataset.action;
    if (!action) return;
    if (action === "finish-onboarding") finishOnboarding();
    if (action === "start-ritual") startRitual();
    if (action === "end-ritual") {
      ritual = { items: [], index: 0, started: false };
      view = "home";
      render();
    }
    if (action === "ritual-done") {
      const habit = ritual.items[ritual.index];
      if (habit && !isDailyDone(state, habit)) toggleDaily(`${habit.cat.id}|${habit.id}`);
      ritual.index += 1;
      render();
    }
    if (action === "ritual-skip") {
      ritual.index += 1;
      render();
    }
    if (action === "ritual-prev") {
      ritual.index = Math.max(0, ritual.index - 1);
      render();
    }
    if (action === "save-note") saveNote();
    if (action === "export-data") exportData();
    if (action === "import-data") document.getElementById("import-file")?.click();
    if (action === "reset-data") resetData();
    if (action === "quick-warrior") {
      if (confirm("Вернуть пресет Воин? Текущие отметки дня и недели будут очищены.")) {
        const spentDaily = getDailyXp();
        const spentWeekly = getWeeklyItems().reduce((sum, habit) => sum + (isWeeklyDone(state, habit) ? habit.xp : 0), 0);
        state.modes = buildModes(PRESETS.warrior);
        state.xp = Math.max(0, state.xp - spentDaily - spentWeekly);
        state.checked = {};
        state.weeklyChecked = {};
        saveState();
        render();
      }
    }
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  render();
})();
