// Local Storage Anahtarları (Keys)
const KEYS = {
  COMPLETED_TOPICS: "web_edu_completed_topics",
  FAVORITE_TOPICS: "web_edu_favorite_topics",
  QUIZ_HISTORY: "web_edu_quiz_history",
  ACHIEVEMENTS: "web_edu_achievements",
  THEME: "web_edu_theme"
};

// Varsayılan Rozet Tanımları
const BADGE_DEFS = [
  {
    id: "first-topic",
    title: "İlk Adım",
    description: "İlk konu anlatımını tamamladın.",
    icon: "bi-book",
    color: "primary"
  },
  {
    id: "js-master",
    title: "JS Fatihi",
    description: "Tüm JavaScript konularını tamamladın.",
    icon: "bi-code-slash",
    color: "warning"
  },
  {
    id: "bs-master",
    title: "Bootstrap Mimarı",
    description: "Tüm Bootstrap konularını tamamladın.",
    icon: "bi-bootstrap",
    color: "info"
  },
  {
    id: "jq-master",
    title: "jQuery Sihirbazı",
    description: "Tüm jQuery konularını tamamladın.",
    icon: "bi-magic",
    color: "success"
  },
  {
    id: "xml-master",
    title: "XML Muhafızı",
    description: "Tüm XML konularını tamamladın.",
    icon: "bi-filetype-xml",
    color: "danger"
  },
  {
    id: "json-master",
    title: "JSON Uzmanı",
    description: "Tüm JSON konularını tamamladın.",
    icon: "bi-braces",
    color: "info"
  },
  {
    id: "first-test",
    title: "İlk Sınav",
    description: "İlk testini başarıyla tamamladın.",
    icon: "bi-journal-check",
    color: "secondary"
  },
  {
    id: "perfect-score",
    title: "Kusursuz",
    description: "Bir testte 100 tam puan aldın!",
    icon: "bi-trophy",
    color: "gold"
  },
  {
    id: "knowledge-king",
    title: "Bilgi Kralı",
    description: "En az 3 testte 80 veya üzeri puan aldın.",
    icon: "bi-crown",
    color: "purple"
  }
];

// Yardımcı Fonksiyonlar: Güvenli Storage Erişimi
function get(key, defaultValue) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (e) {
    console.warn("Storage erişim hatası:", e);
    return defaultValue;
  }
}

function set(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn("Storage yazma hatası:", e);
  }
}

const StorageManager = {
  // --- KONU TAMAMLAMA ---
  getCompletedTopics() {
    return get(KEYS.COMPLETED_TOPICS, []);
  },
  
  toggleTopicCompleted(topicId) {
    const list = this.getCompletedTopics();
    const index = list.indexOf(topicId);
    let completed = false;
    if (index > -1) {
      list.splice(index, 1);
    } else {
      list.push(topicId);
      completed = true;
    }
    set(KEYS.COMPLETED_TOPICS, list);
    this.checkTopicBadges();
    return completed;
  },

  isTopicCompleted(topicId) {
    return this.getCompletedTopics().includes(topicId);
  },

  // --- FAVORİLER ---
  getFavorites() {
    return get(KEYS.FAVORITE_TOPICS, []);
  },

  toggleFavorite(topicId) {
    const list = this.getFavorites();
    const index = list.indexOf(topicId);
    let isFav = false;
    if (index > -1) {
      list.splice(index, 1);
    } else {
      list.push(topicId);
      isFav = true;
    }
    set(KEYS.FAVORITE_TOPICS, list);
    return isFav;
  },

  isFavorite(topicId) {
    return this.getFavorites().includes(topicId);
  },

  // --- TEST GEÇMİŞİ ---
  getQuizHistory() {
    return get(KEYS.QUIZ_HISTORY, []);
  },

  saveQuizResult(result) {
    // result: { date: DateString, score: Number, correct: Number, incorrect: Number, time: Seconds }
    const history = this.getQuizHistory();
    history.unshift(result); // En yeni sonucu başa ekle
    set(KEYS.QUIZ_HISTORY, history);
    
    // Test odaklı başarıları denetle
    this.checkQuizBadges(result, history);
  },

  clearQuizHistory() {
    set(KEYS.QUIZ_HISTORY, []);
  },

  // --- ROZETLER / BAŞARILAR ---
  getUnlockedBadges() {
    return get(KEYS.ACHIEVEMENTS, []);
  },

  unlockBadge(badgeId) {
    const unlocked = this.getUnlockedBadges();
    if (!unlocked.includes(badgeId)) {
      unlocked.push(badgeId);
      set(KEYS.ACHIEVEMENTS, unlocked);
      
      // Event fırlatarak arayüzde tebrik mesajı gösterilmesini sağla
      const event = new CustomEvent("badgeUnlocked", { detail: badgeId });
      window.dispatchEvent(event);
      return true;
    }
    return false;
  },

  checkTopicBadges() {
    const completed = this.getCompletedTopics();
    if (completed.length > 0) {
      this.unlockBadge("first-topic");
    }

    // JS Konuları: js- ile başlar (14 adet)
    const jsTopics = [
      "js-intro", "js-variables", "js-datatypes", "js-operators", "js-conditions",
      "js-loops", "js-functions", "js-arrays", "js-objects", "js-dom",
      "js-events", "js-json", "js-ajax", "js-es6"
    ];
    const hasAllJS = jsTopics.every(id => completed.includes(id));
    if (hasAllJS) this.unlockBadge("js-master");

    // Bootstrap Konuları: bs- ile başlar (12 adet)
    const bsTopics = [
      "bs-intro", "bs-grid", "bs-container", "bs-buttons", "bs-cards", "bs-navbar",
      "bs-forms", "bs-tables", "bs-modal", "bs-carousel", "bs-utilities", "bs-responsive"
    ];
    const hasAllBS = bsTopics.every(id => completed.includes(id));
    if (hasAllBS) this.unlockBadge("bs-master");

    // jQuery Konuları: jq- ile başlar (10 adet)
    const jqTopics = [
      "jq-intro", "jq-selectors", "jq-events", "jq-effects", "jq-animations",
      "jq-dom", "jq-traversing", "jq-ajax", "jq-callbacks", "jq-chaining"
    ];
    const hasAllJQ = jqTopics.every(id => completed.includes(id));
    if (hasAllJQ) this.unlockBadge("jq-master");

    // XML Konuları: xml- ile başlar (10 adet)
    const xmlTopics = [
      "xml-intro", "xml-structure", "xml-elements", "xml-attributes", "xml-tree",
      "xml-parser", "xml-dom", "xml-xpath", "xml-xslt", "xml-vs-json"
    ];
    const hasAllXML = xmlTopics.every(id => completed.includes(id));
    if (hasAllXML) this.unlockBadge("xml-master");

    // JSON Konuları: json- ile başlar
    const jsonCompleted = completed.filter(id => id.startsWith("json-")).length;
    const jsonTopicsCount = 7; // JSON konu sayısı (varsa)
    if (jsonCompleted >= jsonTopicsCount && jsonCompleted > 0) {
      this.unlockBadge("json-master");
    }
  },

  checkQuizBadges(lastResult, history) {
    if (history.length > 0) {
      this.unlockBadge("first-test");
    }

    if (lastResult.score === 100) {
      this.unlockBadge("perfect-score");
    }

    // Bilgi Kralı: En az 3 testte >= 80 puan
    const highScores = history.filter(r => r.score >= 80);
    if (highScores.length >= 3) {
      this.unlockBadge("knowledge-king");
    }
  },

  // --- TEMA ---
  getTheme() {
    try {
      return localStorage.getItem(KEYS.THEME) || "dark";
    } catch (e) {
      return "dark";
    }
  },

  setTheme(theme) {
    try {
      localStorage.setItem(KEYS.THEME, theme);
    } catch (e) {}
  }
};
