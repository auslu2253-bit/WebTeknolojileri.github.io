// Helper: Diziyi karıştırmak (Fisher-Yates Shuffle)
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const QuizEngine = {
  activeQuestions: [], // Aktif sorular
  currentQuestionIndex: 0,
  userAnswers: [], // Seçilen şıkların indeksleri (0,1,2,3) veya null
  startTime: null,
  timerInterval: null,
  elapsedSeconds: 0,
  isFinished: false,
  testMode: "mixed", // "mixed" veya "topic"
  testCategory: null, // Konu testi için kategori adı

  // Karma Test: Soru Havuzundan 20 Soru Seçme
  // JS: %30 (6), BS: %20 (4), JQ: %15 (3), XML: %15 (3), JSON: %20 (4) = 20 Soru
  generateTest(pool) {
    const jsPool = pool.filter(q => q.category === "JavaScript");
    const bsPool = pool.filter(q => q.category === "Bootstrap");
    const jqPool = pool.filter(q => q.category === "jQuery");
    const xmlPool = pool.filter(q => q.category === "XML");
    const jsonPool = pool.filter(q => q.category === "JSON");

    // Rastgele sırala
    const jsShuffled = shuffleArray(jsPool);
    const bsShuffled = shuffleArray(bsPool);
    const jqShuffled = shuffleArray(jqPool);
    const xmlShuffled = shuffleArray(xmlPool);
    const jsonShuffled = shuffleArray(jsonPool);

    // Dağılıma göre seç (6 JS, 4 BS, 3 jQ, 3 XML, 4 JSON = 20 Soru)
    const selectedJS = jsShuffled.slice(0, 6);
    const selectedBS = bsShuffled.slice(0, 4);
    const selectedJQ = jqShuffled.slice(0, 3);
    const selectedXML = xmlShuffled.slice(0, 3);
    const selectedJSON = jsonShuffled.slice(0, 4);

    // Hepsini birleştir ve kendi içinde tekrar karıştır (Karışık soru testi için)
    const combined = [
      ...selectedJS,
      ...selectedBS,
      ...selectedJQ,
      ...selectedXML,
      ...selectedJSON
    ];
    
    this.activeQuestions = shuffleArray(combined);
    this.testMode = "mixed";
    this.testCategory = null;
    this._initTest();
  },

  // Konu Testi: Belirli bir kategoriden 10 soru seçme
  generateTopicTest(pool, category) {
    const categoryPool = pool.filter(q => q.category === category);
    const shuffled = shuffleArray(categoryPool);
    
    this.activeQuestions = shuffled.slice(0, 10);
    this.testMode = "topic";
    this.testCategory = category;
    this._initTest();
  },

  // Zorluk Seviyesi Testi: Kolay, Orta, Zor seviyeye göre soruları seçme
  generateDifficultyTest(pool, difficulty) {
    const diffPool = pool.filter(q => q.difficulty === difficulty);
    const shuffled = shuffleArray(diffPool);
    
    let count = 10;
    if (difficulty === "medium") count = 15;
    if (difficulty === "hard") count = 20;

    // Eğer havuzdaki soru sayısı istenenden azsa, havuzun tamamını al
    count = Math.min(count, shuffled.length);

    this.activeQuestions = shuffled.slice(0, count);
    this.testMode = "difficulty";
    this.testCategory = difficulty;
    this._initTest();
  },

  // Ortak test başlatma işlemleri
  _initTest() {
    this.currentQuestionIndex = 0;
    this.userAnswers = Array(this.activeQuestions.length).fill(null);
    this.elapsedSeconds = 0;
    this.isFinished = false;
    this.startTime = Date.now();

    // Zamanlayıcıyı başlat
    this.startTimer();
  },

  startTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      this.elapsedSeconds++;
      // Bir custom event fırlatıp UI'ın timer yazısını güncellemesini sağla
      const event = new CustomEvent("quizTimerTick", { detail: this.elapsedSeconds });
      window.dispatchEvent(event);
    }, 1000);
  },

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  },

  // Şıkkı seçme
  selectAnswer(questionIndex, optionIndex) {
    // Eğer soru zaten cevaplandıysa tekrar seçime izin verme (anlık geribildirim kilitler)
    if (this.userAnswers[questionIndex] !== null || this.isFinished) {
      return null;
    }

    this.userAnswers[questionIndex] = optionIndex;
    const question = this.activeQuestions[questionIndex];
    const isCorrect = (optionIndex === question.answer);

    // Anlık olarak UI'da doğru/yanlış ve açıklama göstermek için detayları dön
    return {
      isCorrect,
      correctOption: question.answer,
      explanation: question.explanation
    };
  },

  // Testi Bitirme ve Kaydetme
  finish() {
    this.stopTimer();
    this.isFinished = true;

    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    this.activeQuestions.forEach((q, index) => {
      const userAns = this.userAnswers[index];
      if (userAns === null) {
        unansweredCount++;
      } else if (userAns === q.answer) {
        correctCount++;
      } else {
        incorrectCount++;
      }
    });

    const score = Math.round((correctCount / this.activeQuestions.length) * 100);

    const result = {
      id: "quiz-" + Date.now(),
      date: new Date().toLocaleString("tr-TR"),
      score: score,
      correct: correctCount,
      incorrect: incorrectCount,
      unanswered: unansweredCount,
      time: this.elapsedSeconds,
      mode: this.testMode,
      category: this.testCategory
    };

    // Sonucu Local Storage'a kaydet
    StorageManager.saveQuizResult(result);

    return result;
  },

  // İlerleme yüzdesi (Cevaplanan soru / Toplam soru)
  getAnsweredPercentage() {
    const answered = this.userAnswers.filter(ans => ans !== null).length;
    return Math.round((answered / this.activeQuestions.length) * 100);
  }
};
