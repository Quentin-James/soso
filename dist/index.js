"use strict";
// Application SoSo - Pour mon amour ❤️
// Application State
const appState = {
    theme: "light",
    accent: "#ff6b88",
    fontScale: 1,
};
// Data
const loveWords = [
    { lang: "FR", word: "amour", translation: "love" },
    { lang: "EN", word: "love", translation: "amour" },
    { lang: "ES", word: "amor", translation: "love" },
    { lang: "PT", word: "amor", translation: "love" },
    { lang: "DE", word: "Liebe", translation: "love" },
    { lang: "IT", word: "amore", translation: "love" },
    { lang: "NL", word: "liefde", translation: "love" },
    { lang: "TR", word: "aşk", translation: "love" },
    { lang: "RO", word: "iubire", translation: "love" },
    { lang: "PL", word: "miłość", translation: "love" },
    { lang: "SV", word: "kärlek", translation: "love" },
    { lang: "JA", word: "愛 (ai)", translation: "love" },
    { lang: "KO", word: "사랑 (sarang)", translation: "love" },
    { lang: "AR", word: "حب (hubb)", translation: "love" },
    { lang: "RU", word: "любовь (lyubov)", translation: "love" },
    { lang: "ZH", word: "爱 (ài)", translation: "love" },
    { lang: "HI", word: "प्यार (pyaar)", translation: "love" },
    { lang: "GR", word: "αγάπη (agápi)", translation: "love" },
];
const frenchLovelyWords = [
    { lang: "FR", word: "tendresse" },
    { lang: "FR", word: "douceur" },
    { lang: "FR", word: "bonheur" },
    { lang: "FR", word: "complicité" },
    { lang: "FR", word: "sincérité" },
    { lang: "FR", word: "fidélité" },
    { lang: "FR", word: "calme" },
    { lang: "FR", word: "lueur" },
    { lang: "FR", word: "chaleur" },
    { lang: "FR", word: "promesse" },
    { lang: "FR", word: "caresse" },
    { lang: "FR", word: "délicatesse" },
    { lang: "FR", word: "passion" },
    { lang: "FR", word: "émerveillement" },
    { lang: "FR", word: "sérénité" },
    { lang: "FR", word: "éternité" },
];
const quotes = [
    { lang: "FR", type: "quote", text: "Je te choisis aujourd'hui, demain, et chaque jour qui vient.", author: "Anonyme" },
    { lang: "FR", type: "quote", text: "Tu es ma raison de sourire chaque matin.", author: "Anonyme" },
    { lang: "EN", type: "quote", text: "Love is the quiet strength that holds two hearts together.", author: "Anonymous" },
    { lang: "EN", type: "quote", text: "In your arms, I have found my home.", author: "Anonymous" },
    { lang: "ES", type: "quote", text: "Eres mi calma y mi alegría.", author: "Anónimo" },
    { lang: "ES", type: "quote", text: "Contigo, cada momento es especial.", author: "Anónimo" },
    { lang: "IT", type: "quote", text: "Sei il mio porto e la mia vela.", author: "Anonimo" },
    { lang: "PT", type: "poem", text: "No teu sorriso, o mundo fica mais leve.", author: "Anônimo" },
    { lang: "DE", type: "poem", text: "Dein Lachen ist mein Morgenlicht.", author: "Anonym" },
    { lang: "EN", type: "poem", text: "Two hearts, one rhythm, a gentle forever.", author: "Anonymous" },
    { lang: "FR", type: "poem", text: "Dans ton regard, je trouve la maison de mon cœur.", author: "Anonyme" },
    { lang: "FR", type: "poem", text: "Chaque battement de mon cœur murmure ton nom.", author: "Anonyme" },
];
const matchingPairs = [
    { id: "love", left: { lang: "EN", word: "love" }, right: { lang: "FR", word: "amour" } },
    { id: "sweet", left: { lang: "EN", word: "sweet" }, right: { lang: "FR", word: "doux" } },
    { id: "heart", left: { lang: "EN", word: "heart" }, right: { lang: "IT", word: "cuore" } },
    { id: "kiss", left: { lang: "EN", word: "kiss" }, right: { lang: "ES", word: "beso" } },
    { id: "together", left: { lang: "EN", word: "together" }, right: { lang: "PT", word: "juntos" } },
    { id: "forever", left: { lang: "EN", word: "forever" }, right: { lang: "DE", word: "für immer" } },
];
// Constants
const NOTE_STORAGE_KEY = "soso.notes.v1";
const THEME_STORAGE_KEY = "soso.theme.v1";
// Utility Functions
const randomItem = (items) => items[Math.floor(Math.random() * items.length)];
const shuffle = (items) => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
};
const byId = (id) => {
    const el = document.getElementById(id);
    if (!el) {
        throw new Error(`Element #${id} not found`);
    }
    return el;
};
// Theme Management
const saveTheme = () => {
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(appState));
};
const loadTheme = () => {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (!raw)
        return;
    try {
        const parsed = JSON.parse(raw);
        if (parsed.theme)
            appState.theme = parsed.theme;
        if (parsed.accent)
            appState.accent = parsed.accent;
        if (typeof parsed.fontScale === "number")
            appState.fontScale = parsed.fontScale;
    }
    catch {
        // Ignore invalid stored theme
    }
};
const applyTheme = () => {
    const root = document.documentElement;
    root.setAttribute("data-theme", appState.theme);
    root.style.setProperty("--accent", appState.accent);
    root.style.setProperty("--font-scale", appState.fontScale.toFixed(2));
};
// Tab Navigation
const attachTabNavigation = () => {
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");
    tabButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetTab = btn.getAttribute("data-tab");
            tabButtons.forEach((b) => b.classList.remove("active"));
            tabContents.forEach((c) => c.classList.remove("active"));
            btn.classList.add("active");
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add("active");
            }
        });
    });
};
// Random Word Section
const renderRandomWord = () => {
    const word = randomItem(loveWords);
    byId("random-word").textContent = word.word;
    byId("random-lang").textContent = word.lang;
    byId("random-translation").textContent = word.translation ? `= ${word.translation}` : "";
};
const attachRandomizer = () => {
    const button = byId("randomize");
    button.addEventListener("click", renderRandomWord);
    renderRandomWord();
};
// French Words Section
const renderFrenchWords = () => {
    const list = byId("french-words-list");
    list.innerHTML = "";
    frenchLovelyWords.forEach((word) => {
        const li = document.createElement("li");
        li.textContent = word.word;
        list.appendChild(li);
    });
};
// Quotes Section
const renderQuotes = () => {
    const list = byId("quotes-list");
    list.innerHTML = "";
    quotes.forEach((quote) => {
        const li = document.createElement("li");
        li.className = "quote";
        const text = document.createElement("p");
        text.textContent = quote.text;
        const meta = document.createElement("span");
        meta.textContent = `${quote.lang} · ${quote.type}${quote.author ? ` · ${quote.author}` : ""}`;
        li.appendChild(text);
        li.appendChild(meta);
        list.appendChild(li);
    });
};
// Notes Management
const loadNotes = () => {
    const raw = localStorage.getItem(NOTE_STORAGE_KEY);
    if (!raw)
        return [];
    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    }
    catch {
        return [];
    }
};
const saveNotes = (notes) => {
    localStorage.setItem(NOTE_STORAGE_KEY, JSON.stringify(notes));
};
const renderNotes = (notes) => {
    const list = byId("notes-list");
    list.innerHTML = "";
    if (notes.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "Aucune note pour le moment. Envoie-en une pour commencer l'histoire.";
        list.appendChild(empty);
        return;
    }
    notes
        .slice()
        .sort((a, b) => b.createdAt - a.createdAt)
        .forEach((note) => {
        const card = document.createElement("article");
        card.className = "note";
        const heading = document.createElement("header");
        heading.textContent = `${note.sender} → ${note.recipient}`;
        const body = document.createElement("p");
        body.textContent = note.message;
        const meta = document.createElement("span");
        const date = new Date(note.createdAt);
        meta.textContent = `${note.language} · ${date.toLocaleString("fr-FR")}`;
        const actions = document.createElement("div");
        actions.className = "note-actions";
        const copy = document.createElement("button");
        copy.type = "button";
        copy.className = "ghost";
        copy.textContent = "Copier";
        copy.addEventListener("click", async () => {
            const payload = `${note.sender} → ${note.recipient}: ${note.message}`;
            await navigator.clipboard.writeText(payload);
            copy.textContent = "Copié !";
            setTimeout(() => {
                copy.textContent = "Copier";
            }, 1200);
        });
        actions.appendChild(copy);
        card.appendChild(heading);
        card.appendChild(body);
        card.appendChild(meta);
        card.appendChild(actions);
        list.appendChild(card);
    });
};
const attachNotesForm = () => {
    const form = byId("notes-form");
    const sender = byId("note-sender");
    const recipient = byId("note-recipient");
    const message = byId("note-message");
    const language = byId("note-language");
    const clearAll = byId("notes-clear");
    let notes = loadNotes();
    renderNotes(notes);
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!message.value.trim()) {
            message.focus();
            return;
        }
        const newNote = {
            id: crypto.randomUUID(),
            sender: sender.value.trim() || "Moi",
            recipient: recipient.value.trim() || "Toi",
            message: message.value.trim(),
            language: language.value,
            createdAt: Date.now(),
        };
        notes = [newNote, ...notes];
        saveNotes(notes);
        renderNotes(notes);
        message.value = "";
    });
    clearAll.addEventListener("click", () => {
        if (confirm("Supprimer toutes les notes ?")) {
            notes = [];
            saveNotes(notes);
            renderNotes(notes);
        }
    });
};
// Matching Game
const renderGame = () => {
    const board = byId("game-board");
    const status = byId("game-status");
    const reset = byId("game-reset");
    let firstCard = null;
    let secondCard = null;
    let lock = false;
    let moves = 0;
    let matched = 0;
    const cards = shuffle(matchingPairs.flatMap((pair) => [
        { id: pair.id, lang: pair.left.lang, word: pair.left.word },
        { id: pair.id, lang: pair.right.lang, word: pair.right.word },
    ]));
    const updateStatus = () => {
        status.textContent = `Coups: ${moves} · Paires: ${matched}/${matchingPairs.length}`;
    };
    const resetGame = () => {
        board.innerHTML = "";
        firstCard = null;
        secondCard = null;
        lock = false;
        moves = 0;
        matched = 0;
        shuffle(cards).forEach((card) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "card";
            button.setAttribute("data-id", card.id);
            button.setAttribute("data-word", card.word);
            button.setAttribute("data-lang", card.lang);
            button.setAttribute("aria-pressed", "false");
            button.innerHTML = `<span class="lang">${card.lang}</span><span class="word">?</span>`;
            button.addEventListener("click", () => {
                if (lock || button.classList.contains("matched") || button === firstCard) {
                    return;
                }
                button.classList.add("flipped");
                button.setAttribute("aria-pressed", "true");
                const wordEl = button.querySelector(".word");
                if (wordEl) {
                    wordEl.textContent = card.word;
                }
                if (!firstCard) {
                    firstCard = button;
                    return;
                }
                secondCard = button;
                moves += 1;
                lock = true;
                const firstId = firstCard.getAttribute("data-id");
                const secondId = secondCard.getAttribute("data-id");
                if (firstId && secondId && firstId === secondId) {
                    firstCard.classList.add("matched");
                    secondCard.classList.add("matched");
                    matched += 1;
                    firstCard = null;
                    secondCard = null;
                    lock = false;
                    updateStatus();
                    if (matched === matchingPairs.length) {
                        setTimeout(() => {
                            alert(`Bravo ! Tu as terminé en ${moves} coups ! 🎉`);
                        }, 500);
                    }
                    return;
                }
                setTimeout(() => {
                    [firstCard, secondCard].forEach((cardEl) => {
                        if (!cardEl)
                            return;
                        cardEl.classList.remove("flipped");
                        cardEl.setAttribute("aria-pressed", "false");
                        const wordEl = cardEl.querySelector(".word");
                        if (wordEl) {
                            wordEl.textContent = "?";
                        }
                    });
                    firstCard = null;
                    secondCard = null;
                    lock = false;
                    updateStatus();
                }, 800);
            });
            board.appendChild(button);
        });
        updateStatus();
    };
    reset.addEventListener("click", resetGame);
    resetGame();
};
// Theme Customization
const attachThemeControls = () => {
    const themeSelect = byId("theme-select");
    const accentInput = byId("accent-color");
    const fontScale = byId("font-scale");
    const fontScaleValue = byId("font-scale-value");
    themeSelect.value = appState.theme;
    accentInput.value = appState.accent;
    fontScale.value = appState.fontScale.toString();
    fontScaleValue.textContent = appState.fontScale.toFixed(1);
    themeSelect.addEventListener("change", () => {
        appState.theme = themeSelect.value;
        applyTheme();
        saveTheme();
    });
    accentInput.addEventListener("input", () => {
        appState.accent = accentInput.value;
        applyTheme();
        saveTheme();
    });
    fontScale.addEventListener("input", () => {
        appState.fontScale = Number(fontScale.value);
        fontScaleValue.textContent = appState.fontScale.toFixed(1);
        applyTheme();
        saveTheme();
    });
};
// Initialization
const init = () => {
    loadTheme();
    applyTheme();
    attachTabNavigation();
    renderFrenchWords();
    renderQuotes();
    attachRandomizer();
    renderGame();
    attachNotesForm();
    attachThemeControls();
};
document.addEventListener("DOMContentLoaded", init);
