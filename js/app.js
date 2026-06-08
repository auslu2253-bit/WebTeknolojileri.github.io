// ==========================================
// UYGULAMA DURUMLARI (STATE)
// ==========================================
const state = {
  currentFilter: "all",
  currentSearchText: "",
  selectedTopic: null,
  chartInstance: null
};

// ==========================================
// YARDIMCI METOTLAR (HELPERS)
// ==========================================
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Topbar sayfa başlığını günceller
function updatePageTitle(title) {
  $("#page-title").text(title);
}

// ==========================================
// ANA BAŞLANGIÇ (INITIALIZATION)
// ==========================================
$(document).ready(() => {
  initApp();
});

function initApp() {
  // 1. Kaydedilmiş Temayı Uygula
  const savedTheme = StorageManager.getTheme();
  applyTheme(savedTheme);

  // 2. İlk Yönlendirmeyi (Route) Tetikle
  handleRoute();
  updateSidebarProgress();

  // 3. Olay Dinleyicileri Ekle (Event Listeners)
  
  // Tema Değiştirme Butonu
  $("#theme-toggle").click(() => {
    const currentTheme = $("html").attr("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(newTheme);
  });

  // Sayfa dışına veya menü elemanına tıklandığında menüyü mobilde kapat
  $(document).click((e) => {
    if (!$(e.target).closest("#sidebar").length && !$(e.target).closest("#menu-toggle").length) {
      $("#sidebar").removeClass("show-sidebar");
      $("#sidebar-overlay").removeClass("active");
    }
  });

  // Sol menü (Sidebar) sayfa geçişleri
  $(".sidebar-menu-item").click(function() {
    $(".sidebar-menu-item").removeClass("active");
    $(this).addClass("active");
    $("#sidebar").removeClass("show-sidebar");
    $("#sidebar-overlay").removeClass("active");
  });

  // URL Hash değişimini dinle
  window.addEventListener("hashchange", handleRoute);

  // Mobil Menü Açma/Kapatma
  $("#menu-toggle").off("click").click(function(e) {
    e.stopPropagation();
    $("#sidebar").toggleClass("show-sidebar");
    $("#sidebar-overlay").toggleClass("active");
  });

  // Mobil Menü Arkaplanına (Overlay) tıklayınca kapatma
  $("#sidebar-overlay").click(function() {
    $("#sidebar").removeClass("show-sidebar");
    $(this).removeClass("active");
  });

  // Genel Arama Kutuları Dinleyicisi
  $("#topbar-search").on("input", function() {
    const val = $(this).val();
    // Arama yapıldığında Konular sayfasına yönlendir
    state.currentSearchText = val;
    $("#topics-search-input").val(val);
    window.location.hash = "#konular";
    renderTopics();
  });

  $("#topics-search-input").on("input", function() {
    state.currentSearchText = $(this).val();
    $("#topbar-search").val(state.currentSearchText);
    renderTopics();
  });

  // Konu Kategori Filtre Butonları
  $(".filter-btn").click(function() {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");
    state.currentFilter = $(this).data("filter");
    renderTopics();
  });

  // Konu Detayından Listeye Dönüş
  $("#btn-back-to-list").click(() => {
    $("#topic-detail-view").hide();
    $("#topics-main-view").fadeIn(200);
    state.selectedTopic = null;
    updatePageTitle("Konu Tekrarları");
  });

  // Konu Tamamlama Butonu
  $("#btn-toggle-complete").click(() => {
    if (state.selectedTopic) {
      const isCompleted = StorageManager.toggleTopicCompleted(state.selectedTopic.id);
      updateCompleteButtonState(isCompleted);
      updateSidebarProgress();
      renderTopics(); // Arka plandaki kart durumunu güncelle
    }
  });

  // Detay Sayfasındaki Favori Butonu
  $("#btn-toggle-favorite-detail").click(function() {
    if (state.selectedTopic) {
      const isFav = StorageManager.toggleFavorite(state.selectedTopic.id);
      updateFavoriteButtonState(isFav);
      renderTopics();
    }
  });

  // --- TEST OLAYLARI ---
  $("#btn-start-quiz").click(startNewQuiz);
  $("#card-mixed-test").click(startNewQuiz);
  $("#btn-quiz-retake").click(() => {
    // Yeniden çöz: aynı mod ile tekrar başlat
    if (QuizEngine.testMode === "topic" && QuizEngine.testCategory) {
      startTopicTest(QuizEngine.testCategory);
    } else if (QuizEngine.testMode === "difficulty" && QuizEngine.testCategory) {
      startDifficultyTest(QuizEngine.testCategory);
    } else {
      startNewQuiz();
    }
  });
  $("#btn-quiz-go-dashboard").click(() => {
    window.location.hash = "#dashboard";
  });

  // Konu Testi Kategori Butonları
  $(".topic-cat-btn").click(function() {
    const category = $(this).data("category");
    startTopicTest(category);
  });

  // Zorluk Testi Butonları
  $(".difficulty-cat-btn").click(function(e) {
    e.stopPropagation();
    const difficulty = $(this).data("difficulty");
    startDifficultyTest(difficulty);
  });

  $("#btn-quiz-prev").click(() => {
    if (QuizEngine.currentQuestionIndex > 0) {
      QuizEngine.currentQuestionIndex--;
      renderActiveQuestion();
    }
  });

  $("#btn-quiz-next").click(() => {
    if (QuizEngine.currentQuestionIndex < QuizEngine.activeQuestions.length - 1) {
      QuizEngine.currentQuestionIndex++;
      renderActiveQuestion();
    }
  });

  $("#btn-quiz-finish").click(finishQuiz);

  // Soru Sayacı Tick Olayı
  window.addEventListener("quizTimerTick", (e) => {
    $("#quiz-timer-display span").text(formatTime(e.detail));
  });

  // Rozet Kazanma Olayı (StorageManager'dan tetiklenir)
  window.addEventListener("badgeUnlocked", (e) => {
    showBadgeToast(e.detail);
    updateSidebarProgress(); // Rozet kazanılınca verileri tazele
  });
}

// ==========================================
// TEMA UYGULAMA (THEME STYLING)
// ==========================================
function applyTheme(theme) {
  $("html").attr("data-theme", theme);
  StorageManager.setTheme(theme);

  const icon = $("#theme-icon");
  if (theme === "dark") {
    icon.removeClass("bi-moon-fill").addClass("bi-sun-fill");
  } else {
    icon.removeClass("bi-sun-fill").addClass("bi-moon-fill");
  }

  // Dashboard grafiğini yeni tema renkleriyle güncelle
  if (window.location.hash === "#dashboard" || window.location.hash === "") {
    setTimeout(renderPerformanceChart, 50);
  }
}

// ==========================================
// SPA ROUTER (SAYFA YÖNLENDİRME)
// ==========================================
function handleRoute() {
  const hash = window.location.hash || "#dashboard";
  
  // Tüm sayfaları gizle
  $(".page-container").removeClass("active-page");
  
  // Sidebar menü aktif durumunu güncelle
  $(".sidebar-menu-item").removeClass("active");

  if (hash.startsWith("#dashboard")) {
    $("#dashboard").addClass("active-page");
    $('[data-page="dashboard"]').addClass("active");
    updatePageTitle("Eğitim Paneli");
    renderDashboard();
  } else if (hash.startsWith("#konular")) {
    $("#konular").addClass("active-page");
    $('[data-page="konular"]').addClass("active");
    
    // Eğer konu detayı aktif değilse ana listeyi göster
    if (!state.selectedTopic) {
      $("#topic-detail-view").hide();
      $("#topics-main-view").show();
      updatePageTitle("Konu Tekrarları");
    } else {
      $("#topics-main-view").hide();
      $("#topic-detail-view").show();
      updatePageTitle(`Konu: ${state.selectedTopic.title}`);
    }
    renderTopics();
  } else if (hash.startsWith("#testler")) {
    $("#testler").addClass("active-page");
    $('[data-page="testler"]').addClass("active");
    updatePageTitle("Sınav Merkezi");
    renderQuizScreen();
  } else if (hash.startsWith("#basarilar")) {
    $("#basarilar").addClass("active-page");
    $('[data-page="basarilar"]').addClass("active");
    updatePageTitle("Başarılar ve Rozetler");
    renderBadges();
  }
}

// ==========================================
// 1. DASHBOARD SAYFASI (MAIN DASHBOARD)
// ==========================================
function renderDashboard() {
  // A. İstatistik Değerlerini Hesapla
  const completed = StorageManager.getCompletedTopics().length;
  $("#stat-completed-count").text(`${completed}/46`);

  const history = StorageManager.getQuizHistory();
  $("#stat-quiz-count").text(history.length);

  let avgSuccess = 0;
  if (history.length > 0) {
    const totalScore = history.reduce((sum, r) => sum + r.score, 0);
    avgSuccess = Math.round(totalScore / history.length);
  }
  $("#stat-success-rate").text(`${avgSuccess}%`);

  const badgesUnlocked = StorageManager.getUnlockedBadges().length;
  $("#stat-badge-count").text(`${badgesUnlocked}/${BADGE_DEFS.length}`);

  // B. Grafiği Çiz
  renderPerformanceChart();

  // C. Son Çözülen Testler Tablosu
  const tbody = $("#recent-tests-tbody");
  tbody.empty();
  if (history.length === 0) {
    tbody.append(`<tr><td colspan="5" class="text-muted py-4">Henüz çözülmüş bir test bulunmuyor.</td></tr>`);
  } else {
    // Son 5 testi göster
    history.slice(0, 5).forEach(r => {
      let badgeClass = "bg-danger";
      if (r.score >= 80) badgeClass = "bg-success text-white";
      else if (r.score >= 50) badgeClass = "bg-warning text-dark";

      tbody.append(`
        <tr>
          <td><small class="fw-semibold">${r.date.split(' ')[0]}</small></td>
          <td class="text-success fw-bold">${r.correct}</td>
          <td class="text-danger fw-bold">${r.incorrect}</td>
          <td>${formatTime(r.time)}</td>
          <td><span class="badge ${badgeClass} test-badge-score">${r.score}</span></td>
        </tr>
      `);
    });
  }

  // D. Son Kazanılan Rozetler Listesi (Dashboard Sağ Panel)
  const badgesList = $("#dashboard-badges-list");
  badgesList.empty();
  const unlockedIds = StorageManager.getUnlockedBadges();
  
  if (unlockedIds.length === 0) {
    badgesList.append(`<p class="text-muted text-center py-4">Henüz kazanılan rozet yok. Konuları çalışarak rozet kazanabilirsiniz!</p>`);
  } else {
    // Son 3 rozeti listele
    const lastUnlocked = BADGE_DEFS.filter(b => unlockedIds.includes(b.id)).slice(-3).reverse();
    lastUnlocked.forEach(b => {
      let iconColorClass = `text-${b.color}`;
      if (b.color === "gold") iconColorClass = "text-warning";
      
      badgesList.append(`
        <div class="d-flex align-items-center gap-3 p-2 border-bottom border-secondary-subtle">
          <div class="badge-icon-wrap bg-dark d-flex align-items-center justify-content-center" style="width: 45px; height: 45px; min-width:45px; border-radius: 50%; border: 1px solid var(--border-color)">
            <i class="bi ${b.icon} ${iconColorClass}" style="font-size: 1.25rem;"></i>
          </div>
          <div>
            <h5 class="h6 mb-0 fw-bold">${b.title}</h5>
            <p class="mb-0 text-muted" style="font-size: 0.75rem;">${b.description}</p>
          </div>
        </div>
      `);
    });
  }

  // E. Favori Konular (Dashboard Sağ Panel)
  const favList = $("#dashboard-favorites-list");
  favList.empty();
  const favIds = StorageManager.getFavorites();

  if (favIds.length === 0) {
    favList.append(`<p class="text-muted text-center py-3">Henüz favori konu eklenmemiş.</p>`);
  } else {
    const favTopics = topics.filter(t => favIds.includes(t.id));
    favTopics.forEach(t => {
      let catClass = "cat-js";
      if (t.category === "Bootstrap") catClass = "cat-bs";
      else if (t.category === "jQuery") catClass = "cat-jq";
      else if (t.category === "XML") catClass = "cat-xml";
      else if (t.category === "JSON") catClass = "cat-json";

      favList.append(`
        <a href="#konular" class="list-group-item list-group-item-action bg-transparent border-0 d-flex justify-content-between align-items-center py-2 px-1 text-decoration-none" data-id="${t.id}">
          <span class="text-main fw-semibold text-truncate" style="max-width: 170px;">${t.title}</span>
          <span class="cat-tag ${catClass}">${t.category}</span>
        </a>
      `);
    });

    // Favori linklerine tıklanınca konuyu aç
    $("#dashboard-favorites-list a").click(function(e) {
      e.preventDefault();
      const topicId = $(this).data("id");
      const topic = topics.find(t => t.id === topicId);
      if (topic) {
        openTopicDetail(topic);
      }
    });
  }
}

// İlerleme yüzdelerine göre Radar Grafik çizimi
function renderPerformanceChart() {
  const ctx = document.getElementById("performanceChart");
  if (!ctx) return;

  if (state.chartInstance) {
    state.chartInstance.destroy();
  }

  const completedList = StorageManager.getCompletedTopics();
  
  // Kategorilere göre bitirme sayıları
  const jsCount = completedList.filter(id => id.startsWith("js-")).length;
  const bsCount = completedList.filter(id => id.startsWith("bs-")).length;
  const jqCount = completedList.filter(id => id.startsWith("jq-")).length;
  const xmlCount = completedList.filter(id => id.startsWith("xml-")).length;
  const jsonCount = completedList.filter(id => id.startsWith("json-")).length;

  const jsPercent = Math.round((jsCount / 14) * 100);
  const bsPercent = Math.round((bsCount / 12) * 100);
  const jqPercent = Math.round((jqCount / 10) * 100);
  const xmlPercent = Math.round((xmlCount / 10) * 100);
  const jsonPercent = jsonCount > 0 ? Math.round((jsonCount / 7) * 100) : 0;

  const theme = StorageManager.getTheme();
  const gridColor = theme === "dark" ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.08)";
  const labelColor = theme === "dark" ? "#9ca3af" : "#64748b";

  state.chartInstance = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['JavaScript', 'Bootstrap', 'jQuery', 'XML', 'JSON'],
      datasets: [{
        label: 'Konu İlerlemesi (%)',
        data: [jsPercent, bsPercent, jqPercent, xmlPercent, jsonPercent],
        backgroundColor: 'rgba(124, 58, 237, 0.15)',
        borderColor: '#7c3aed',
        borderWidth: 2,
        pointBackgroundColor: '#2563eb',
        pointBorderColor: '#ffffff',
        pointHoverBackgroundColor: '#ffffff',
        pointHoverBorderColor: '#2563eb'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          angleLines: { color: gridColor },
          grid: { color: gridColor },
          pointLabels: {
            color: labelColor,
            font: {
              family: 'Outfit',
              size: 12,
              weight: 'bold'
            }
          },
          ticks: {
            backdropColor: 'transparent',
            color: labelColor,
            font: { family: 'Outfit' },
            beginAtZero: true,
            max: 100,
            stepSize: 25
          }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

// ==========================================
// 2. KONU TEKRARLARI SAYFASI (LEARNING TOPICS)
// ==========================================
function renderTopics() {
  const grid = $("#topics-grid");
  grid.empty();

  // Favoriler listesi
  const favorites = StorageManager.getFavorites();
  const completed = StorageManager.getCompletedTopics();

  // Arama ve Filtre koşullarına göre konuları süz
  const filtered = topics.filter(t => {
    // Kategori Filtresi
    if (state.currentFilter !== "all" && state.currentFilter !== "favorites") {
      if (t.category !== state.currentFilter) return false;
    }
    if (state.currentFilter === "favorites") {
      if (!favorites.includes(t.id)) return false;
    }

    // Arama Kelimesi Filtresi
    if (state.currentSearchText.trim() !== "") {
      const q = state.currentSearchText.toLowerCase();
      const matchTitle = t.title.toLowerCase().includes(q);
      const matchSummary = t.summary.toLowerCase().includes(q);
      const matchPoints = t.points.some(p => p.toLowerCase().includes(q));
      const matchNotes = t.notes.toLowerCase().includes(q);
      const matchCode = t.code.toLowerCase().includes(q);
      
      return matchTitle || matchSummary || matchPoints || matchNotes || matchCode;
    }

    return true;
  });

  if (filtered.length === 0) {
    grid.append(`
      <div class="col-12 text-center py-5">
        <i class="bi bi-search text-muted" style="font-size: 3rem;"></i>
        <h3 class="h5 fw-bold mt-3">Aramayla Eşleşen Konu Bulunamadı</h3>
        <p class="text-muted">Farklı bir arama kelimesi veya kategori filtresi deneyebilirsiniz.</p>
      </div>
    `);
    return;
  }

  // Konu kartlarını ekrana yazdır
  filtered.forEach(t => {
    const isCompleted = completed.includes(t.id);
    const isFav = favorites.includes(t.id);

    let catClass = "cat-js";
    if (t.category === "Bootstrap") catClass = "cat-bs";
    else if (t.category === "jQuery") catClass = "cat-jq";
    else if (t.category === "XML") catClass = "cat-xml";
    else if (t.category === "JSON") catClass = "cat-json";

    const card = $(`
      <div class="glass-panel topic-card" data-id="${t.id}">
        <div class="topic-card-header">
          <span class="cat-tag ${catClass}">${t.category}</span>
          <button class="favorite-btn ${isFav ? 'active' : ''}" data-id="${t.id}" aria-label="Favorilere ekle">
            <i class="bi ${isFav ? 'bi-star-fill' : 'bi-star'}"></i>
          </button>
        </div>
        
        <div class="topic-card-body">
          <h4>${t.title}</h4>
          <p>${t.summary}</p>
        </div>

        <div class="topic-card-footer">
          <div class="topic-read-badge ${isCompleted ? 'completed' : 'pending'}">
            <i class="bi ${isCompleted ? 'bi-check-circle-fill' : 'bi-circle'}"></i>
            <span>${isCompleted ? 'Tamamlandı' : 'Çalışılmadı'}</span>
          </div>
          <i class="bi bi-chevron-right text-muted"></i>
        </div>
      </div>
    `);

    // Kart gövdesine tıklandığında detay sayfasını aç
    card.on("click", function(e) {
      if ($(e.target).closest(".favorite-btn").length === 0) {
        openTopicDetail(t);
      }
    });

    // Kart içindeki favori butonuna tıklandığında favoriyi kaydet
    card.find(".favorite-btn").on("click", function(e) {
      e.stopPropagation();
      const topicId = $(this).data("id");
      const active = StorageManager.toggleFavorite(topicId);
      $(this).toggleClass("active", active);
      $(this).find("i").toggleClass("bi-star-fill", active).toggleClass("bi-star", !active);
    });

    grid.append(card);
  });
}

function openTopicDetail(topic) {
  state.selectedTopic = topic;
  
  // Görünümü değiştir
  $("#topics-main-view").hide();
  $("#topic-detail-view").fadeIn(250);
  
  updatePageTitle(`Konu: ${topic.title}`);
  window.location.hash = "#konular"; // Url güncelle

  // Detay içeriklerini doldur
  $("#detail-category").text(topic.category);
  // Kategori stil tagini ata
  $("#detail-category").removeClass("cat-js cat-bs cat-jq cat-xml");
  let catClass = "cat-js";
  if (topic.category === "Bootstrap") catClass = "cat-bs";
  else if (topic.category === "jQuery") catClass = "cat-jq";
  else if (topic.category === "XML") catClass = "cat-xml";
  else if (topic.category === "JSON") catClass = "cat-json";
  $("#detail-category").addClass(catClass);

  $("#detail-title").text(topic.title);
  $("#detail-summary").text(topic.summary);

  // Önemli Noktaları doldur
  const pointsList = $("#detail-points");
  pointsList.empty();
  topic.points.forEach(pt => {
    pointsList.append(`<li>${pt}</li>`);
  });

  // Notları doldur
  $("#detail-notes").text(topic.notes);

  // Kodu ekle ve Prism ile renklendir
  const codeEl = $("#detail-code");
  codeEl.text(topic.code);
  codeEl.removeClass(); // Tüm dilleri temizle
  
  let prismLang = "javascript";
  if (topic.codeLanguage === "html") prismLang = "markup";
  else if (topic.codeLanguage === "xml") prismLang = "markup";

  codeEl.addClass(`language-${prismLang}`);
  $("#detail-code-lang").text(topic.codeLanguage.toUpperCase());

  // Prism renklendirmeyi tetikle
  Prism.highlightElement(codeEl[0]);

  // Buton durumlarını güncelle
  updateCompleteButtonState(StorageManager.isTopicCompleted(topic.id));
  updateFavoriteButtonState(StorageManager.isFavorite(topic.id));

  // Sayfayı yukarı kaydır
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateCompleteButtonState(isCompleted) {
  const btn = $("#btn-toggle-complete");
  if (isCompleted) {
    btn.addClass("completed-state");
    btn.find("i").removeClass("bi-check-circle").addClass("bi-check-circle-fill");
    btn.find("span").text("Tamamlandı");
  } else {
    btn.removeClass("completed-state");
    btn.find("i").removeClass("bi-check-circle-fill").addClass("bi-check-circle");
    btn.find("span").text("Tamamlandı Olarak İşaretle");
  }
}

function updateFavoriteButtonState(isFavorite) {
  const btn = $("#btn-toggle-favorite-detail");
  btn.toggleClass("active", isFavorite);
  btn.find("i").toggleClass("bi-star-fill", isFavorite).toggleClass("bi-star", !isFavorite);
}

// ==========================================
// 3. TESTLER SAYFASI (QUIZ SECTION)
// ==========================================
function renderQuizScreen() {
  if (QuizEngine.isFinished) {
    // A. Sonuç Ekranı Göster
    $("#quiz-setup-view").hide();
    $("#quiz-active-view").hide();
    $("#quiz-result-view").show();
  } else if (QuizEngine.activeQuestions.length > 0) {
    // B. Aktif Soru Ekranı Göster
    $("#quiz-setup-view").hide();
    $("#quiz-result-view").hide();
    $("#quiz-active-view").css("display", "grid");
    renderActiveQuestion();
  } else {
    // C. Kurulum / Başlangıç Ekranı Göster
    $("#quiz-active-view").hide();
    $("#quiz-result-view").hide();
    $("#quiz-setup-view").show();
  }
}

function startNewQuiz() {
  QuizEngine.generateTest(questions);
  renderQuizScreen();
}

function startTopicTest(category) {
  QuizEngine.generateTopicTest(questions, category);
  renderQuizScreen();
}

function startDifficultyTest(difficulty) {
  QuizEngine.generateDifficultyTest(questions, difficulty);
  renderQuizScreen();
}

function renderActiveQuestion() {
  const currentIndex = QuizEngine.currentQuestionIndex;
  const question = QuizEngine.activeQuestions[currentIndex];
  const userAnswer = QuizEngine.userAnswers[currentIndex];

  // Kategori Etiketi
  $("#quiz-question-category").text(question.category);
  $("#quiz-question-category").removeClass("cat-js cat-bs cat-jq cat-xml cat-json");
  let catClass = "cat-js";
  if (question.category === "Bootstrap") catClass = "cat-bs";
  else if (question.category === "jQuery") catClass = "cat-jq";
  else if (question.category === "XML") catClass = "cat-xml";
  else if (question.category === "JSON") catClass = "cat-json";
  $("#quiz-question-category").addClass(catClass);

  // Soru metni (Soru Numarası ile birlikte)
  $("#quiz-question-text").text(`Soru ${currentIndex + 1}: ${question.question}`);

  // Kod Okuma Soruları için Kod Parçası Gösterimi
  const codeSnippetBox = $("#quiz-code-snippet");
  if (question.type === "code-reading" && question.codeSnippet) {
    const codeEl = $("#quiz-code-content");
    codeEl.text(question.codeSnippet);
    codeEl.removeClass().addClass("language-javascript");
    
    // Dil etiketi
    let codeLang = "JavaScript";
    if (question.category === "Bootstrap" || question.category === "XML") codeLang = "HTML/XML";
    $("#quiz-code-lang").text(codeLang);
    
    codeSnippetBox.removeClass("d-none");
    // Prism ile renklendirme
    if (window.Prism) Prism.highlightElement(codeEl[0]);
  } else {
    codeSnippetBox.addClass("d-none");
  }

  // Şıklar Listesi
  const container = $("#quiz-options-container");
  container.empty();

  // Soru tipine göre farklı render
  if (question.type === "true-false") {
    // Doğru/Yanlış soruları: 2 büyük buton
    const tfContainer = $('<div class="tf-options-grid"></div>');
    
    question.options.forEach((opt, optIndex) => {
      let optBtnClass = optIndex === 0 ? "tf-dogru" : "tf-yanlis";
      let iconClass = optIndex === 0 ? "bi-check-circle" : "bi-x-circle";
      
      if (userAnswer !== null) {
        if (optIndex === question.answer) {
          optBtnClass += " correct-choice";
        } else if (optIndex === userAnswer) {
          optBtnClass += " wrong-choice";
        }
      }

      const btn = $(`
        <button class="tf-option-btn ${optBtnClass}" ${userAnswer !== null ? 'disabled' : ''}>
          <i class="bi ${iconClass}"></i>
          <span>${opt}</span>
        </button>
      `);

      btn.click(() => selectOption(optIndex));
      tfContainer.append(btn);
    });
    
    container.append(tfContainer);
  } else {
    // Çoktan Seçmeli ve Kod Okuma soruları: Standart 4 şıklı
    question.options.forEach((opt, optIndex) => {
      const letter = String.fromCharCode(65 + optIndex); // A, B, C, D
      let optBtnClass = "";
      
      if (userAnswer !== null) {
        if (optIndex === question.answer) {
          optBtnClass = "correct-choice";
        } else if (optIndex === userAnswer) {
          optBtnClass = "wrong-choice";
        }
      }

      const btn = $(`
        <button class="option-btn ${optBtnClass}" ${userAnswer !== null ? 'disabled' : ''}>
          <span class="option-letter">${letter}</span>
          <span class="option-text">${opt}</span>
        </button>
      `);

      btn.click(() => selectOption(optIndex));
      container.append(btn);
    });
  }

  // Açıklama Kutusu Görünümü
  const explBox = $("#quiz-explanation-box");
  if (userAnswer !== null) {
    $("#quiz-explanation-text").text(question.explanation);
    explBox.removeClass("d-none");
  } else {
    explBox.addClass("d-none");
  }

  // İlerleme yüzdelerini güncelle
  const percent = QuizEngine.getAnsweredPercentage();
  $("#quiz-progress-percent").text(`${percent}%`);
  $("#quiz-progress-fill").css("width", `${percent}%`);

  // Navigasyon Butonlarını Ayarla
  $("#btn-quiz-prev").prop("disabled", currentIndex === 0);
  
  if (currentIndex === QuizEngine.activeQuestions.length - 1) {
    $("#btn-quiz-next").hide();
    $("#btn-quiz-finish").show();
  } else {
    $("#btn-quiz-next").show();
    $("#btn-quiz-finish").hide();
  }

  // Sağ Panel: 1-20 arası Düğme Izgarası (Grid)
  renderQuestionGrid();
}

function renderQuestionGrid() {
  const grid = $("#quiz-question-grid");
  grid.empty();

  QuizEngine.activeQuestions.forEach((q, index) => {
    const ans = QuizEngine.userAnswers[index];
    let stateClass = "";
    if (ans !== null) {
      stateClass = (ans === q.answer) ? "answered-correct" : "answered-wrong";
    }

    const isActive = index === QuizEngine.currentQuestionIndex;

    const btn = $(`
      <button class="quiz-grid-btn ${stateClass} ${isActive ? 'active' : ''}">
        ${index + 1}
      </button>
    `);

    btn.click(() => {
      QuizEngine.currentQuestionIndex = index;
      renderActiveQuestion();
    });

    grid.append(btn);
  });
}

function selectOption(optionIndex) {
  const currentIndex = QuizEngine.currentQuestionIndex;
  const result = QuizEngine.selectAnswer(currentIndex, optionIndex);

  if (result) {
    // Doğru ise küçük bir kutlama efekti fırlatılabilir (isteğe bağlı)
    if (result.isCorrect && window.confetti) {
      window.confetti({
        particleCount: 30,
        spread: 40,
        origin: { y: 0.8 }
      });
    }
    // Ekranı güncelle (seçimleri boya, açıklamayı aç)
    renderActiveQuestion();
  }
}

function finishQuiz() {
  // Cevapsız soru kontrolü yap
  const unanswered = QuizEngine.userAnswers.filter(ans => ans === null).length;
  if (unanswered > 0) {
    if (!confirm(`Henüz cevaplamadığınız ${unanswered} soru bulunuyor. Testi bitirmek istediğinize emin misiniz?`)) {
      return;
    }
  }

  const result = QuizEngine.finish();

  // Sonuç ekranını doldur
  $("#result-score-text").text(result.score);
  $("#result-stat-correct").text(result.correct);
  $("#result-stat-incorrect").text(result.incorrect);
  $("#result-stat-unanswered").text(result.unanswered);
  $("#result-stat-time").text(formatTime(result.time));

  // Sınav ekranını sonuç görünümüne kaydır
  renderQuizScreen();

  // Yüksek başarıda kutlama efekti fırlat (Confetti)
  if (result.score >= 70 && window.confetti) {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      window.confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      window.confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }
}

// ==========================================
// 4. BAŞARILAR SAYFASI (ACHIEVEMENTS GRID)
// ==========================================
function renderBadges() {
  const container = $("#badges-grid-container");
  container.empty();

  const unlocked = StorageManager.getUnlockedBadges();

  BADGE_DEFS.forEach(b => {
    const isUnlocked = unlocked.includes(b.id);
    let colorClass = `bg-${b.color}`;
    // Özel renk haritası
    if (b.color === "gold") colorClass = "bg-gold";
    else if (b.color === "purple") colorClass = "bg-purple-badge";

    const card = $(`
      <div class="glass-panel badge-card ${!isUnlocked ? 'locked' : ''}">
        <div class="badge-icon-wrap ${colorClass}">
          <i class="bi ${b.icon}"></i>
        </div>
        <h4>${b.title}</h4>
        <p class="mb-0">${b.description}</p>
      </div>
    `);

    container.append(card);
  });
}

// ==========================================
// 5. YAN BİLDİRİM TOAST VE İLERLEME (PROGRESS)
// ==========================================
function showBadgeToast(badgeId) {
  const badge = BADGE_DEFS.find(b => b.id === badgeId);
  if (!badge) return;

  const toast = $("#badge-toast");
  $("#toast-badge-title").text(badge.title);
  $("#toast-badge-desc").text(badge.description);

  // Toast içindeki ikonu güncelle
  const icon = toast.find(".crown-icon");
  icon.removeClass().addClass(`bi ${badge.icon} crown-icon`);

  // Confetti patlaması
  if (window.confetti) {
    window.confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }

  // Toast'u göster ve 4 saniye sonra kapat
  toast.css("display", "flex").fadeIn(300);
  
  setTimeout(() => {
    toast.fadeOut(300);
  }, 4000);
}

function updateSidebarProgress() {
  const completedCount = StorageManager.getCompletedTopics().length;
  const totalTopics = 53; // JS:14 + BS:12 + JQ:10 + XML:10 + JSON:7
  const percentage = Math.round((completedCount / totalTopics) * 100);

  $("#sidebar-progress-text").text(`${percentage}%`);
  $("#sidebar-progress-fill").css("width", `${percentage}%`);
}
