const questions = [
  // ==========================================
  // JAVASCRIPT SORULARI
  // ==========================================
  // KOLAY
  {
    id: "js-easy-1", category: "JavaScript", topic: "Değişkenler", type: "multiple-choice", difficulty: "easy",
    question: "JavaScript'te değişken tanımlamak için hangisi kullanılmaz?",
    codeSnippet: null, options: ["var", "let", "const", "def"], answer: 3,
    explanation: "JavaScript'te 'def' adında bir değişken tanımlama komutu yoktur; Python'da fonksiyon tanımlamak için kullanılır."
  },
  {
    id: "js-easy-2", category: "JavaScript", topic: "Veri Tipleri", type: "multiple-choice", difficulty: "easy",
    question: "Aşağıdakilerden hangisi bir metin (string) değeridir?",
    codeSnippet: null, options: ["123", "true", "\"Merhaba\"", "null"], answer: 2,
    explanation: "Tırnak işaretleri içindeki değerler string (metin) kabul edilir."
  },
  {
    id: "js-easy-3", category: "JavaScript", topic: "Operatörler", type: "multiple-choice", difficulty: "easy",
    question: "Toplama işlemi yapmak için hangi operatör kullanılır?",
    codeSnippet: null, options: ["*", "/", "+", "-"], answer: 2,
    explanation: "Matematiksel toplama işlemi için '+' operatörü kullanılır."
  },
  {
    id: "js-easy-4", category: "JavaScript", topic: "Koşullar", type: "true-false", difficulty: "easy",
    question: "if yapısı, bir koşulun doğru (true) olup olmadığını kontrol etmek için kullanılır.",
    codeSnippet: null, options: ["Doğru", "Yanlış"], answer: 0,
    explanation: "if ifadesi temel bir mantıksal kontrol yapısıdır."
  },
  {
    id: "js-easy-5", category: "JavaScript", topic: "Diziler", type: "code-reading", difficulty: "easy",
    question: "Dizinin ilk elemanına ulaşmak için hangi indeks kullanılır?",
    codeSnippet: "let meyveler = ['Elma', 'Armut', 'Muz'];\nconsole.log(meyveler[?]);", options: ["1", "0", "2", "-1"], answer: 1,
    explanation: "Dizilerin indeksleri 0'dan başlar."
  },
  {
    id: "js-easy-6", category: "JavaScript", topic: "Fonksiyonlar", type: "multiple-choice", difficulty: "easy",
    question: "JavaScript'te bir fonksiyon nasıl çağrılır?",
    codeSnippet: null, options: ["call myFunc", "myFunc()", "execute myFunc", "myFunc;"], answer: 1,
    explanation: "Fonksiyonlar yanına parantez açılarak () çağrılır."
  },
  {
    id: "js-easy-7", category: "JavaScript", topic: "DOM", type: "multiple-choice", difficulty: "easy",
    question: "HTML belgesindeki bir elemanı id'sine göre seçmek için hangisi kullanılır?",
    codeSnippet: null, options: ["getElementsByTagName", "querySelector", "getElementById", "getElementsByClassName"], answer: 2,
    explanation: "Bir elemanı doğrudan id'si ile seçmek için getElementById kullanılır."
  },
  {
    id: "js-easy-8", category: "JavaScript", topic: "Değişkenler", type: "true-false", difficulty: "easy",
    question: "'const' ile oluşturulan bir değişkene daha sonra yeni bir değer atanabilir.",
    codeSnippet: null, options: ["Doğru", "Yanlış"], answer: 1,
    explanation: "'const' sabit anlamına gelir ve değeri sonradan değiştirilemez."
  },
  {
    id: "js-easy-9", category: "JavaScript", topic: "Döngüler", type: "multiple-choice", difficulty: "easy",
    question: "Belirli bir işlemi tekrar tekrar yapmak için hangi yapı kullanılır?",
    codeSnippet: null, options: ["if-else", "switch", "for", "return"], answer: 2,
    explanation: "'for' döngüsü işlemleri tekrarlamak için kullanılır."
  },
  {
    id: "js-easy-10", category: "JavaScript", topic: "Konsol", type: "code-reading", difficulty: "easy",
    question: "Ekrana mesaj yazdırmak için ne kullanılır?",
    codeSnippet: "____.log('Merhaba Dünya!');", options: ["window", "console", "document", "print"], answer: 1,
    explanation: "Geliştirici konsoluna mesaj yazdırmak için console.log kullanılır."
  },
  {
    id: "js-easy-11", category: "JavaScript", topic: "Olaylar", type: "multiple-choice", difficulty: "easy",
    question: "Bir butona tıklandığında hangi olay (event) tetiklenir?",
    codeSnippet: null, options: ["hover", "change", "click", "keydown"], answer: 2,
    explanation: "Tıklama işlemi 'click' olayı ile yakalanır."
  },
  {
    id: "js-easy-12", category: "JavaScript", topic: "Objeler", type: "true-false", difficulty: "easy",
    question: "Objelerde değerlere anahtar (key) isimleri ile ulaşılır.",
    codeSnippet: null, options: ["Doğru", "Yanlış"], answer: 0,
    explanation: "Objeler 'anahtar: değer' çiftlerinden oluşur."
  },

  // ORTA
  {
    id: "js-med-1", category: "JavaScript", topic: "Değişkenler", type: "multiple-choice", difficulty: "medium",
    question: "'let' ve 'var' arasındaki temel fark nedir?",
    codeSnippet: null, options: ["var sadece sayıları tutar.", "let blok kapsamına (block scope) sahiptir, var ise fonksiyon kapsamına.", "let daha yavaştır.", "var sadece diziler için kullanılır."], answer: 1,
    explanation: "'let' blok içinde geçerliyken, 'var' en yakın fonksiyonun içine kadar geçerlidir."
  },
  {
    id: "js-med-2", category: "JavaScript", topic: "Eşitlik", type: "code-reading", difficulty: "medium",
    question: "Bu kodun sonucu ne olur?",
    codeSnippet: "console.log(5 == '5');", options: ["true", "false", "undefined", "NaN"], answer: 0,
    explanation: "'==' operatörü sadece değerleri kıyaslar, tipler farklı olsa bile eşit kabul eder (type coercion)."
  },
  {
    id: "js-med-3", category: "JavaScript", topic: "Eşitlik", type: "code-reading", difficulty: "medium",
    question: "Bu kodun sonucu ne olur?",
    codeSnippet: "console.log(5 === '5');", options: ["true", "false", "undefined", "NaN"], answer: 1,
    explanation: "'===' (sıkı eşitlik) hem değeri hem de veri tipini kontrol eder. Biri sayı, diğeri metin olduğu için false döner."
  },
  {
    id: "js-med-4", category: "JavaScript", topic: "Diziler", type: "multiple-choice", difficulty: "medium",
    question: "Bir dizinin sonuna eleman eklemek için hangi metod kullanılır?",
    codeSnippet: null, options: ["pop()", "push()", "shift()", "unshift()"], answer: 1,
    explanation: "'push()' dizinin sonuna, 'unshift()' ise başına eleman ekler."
  },
  {
    id: "js-med-5", category: "JavaScript", topic: "Fonksiyonlar", type: "true-false", difficulty: "medium",
    question: "Arrow function (Ok fonksiyonları) 'this' bağlamını her zaman tanımlandığı yerdeki kapsama bağlar.",
    codeSnippet: null, options: ["Doğru", "Yanlış"], answer: 0,
    explanation: "Ok fonksiyonları kendi 'this' bağlamlarını oluşturmaz, üst kapsamdan miras alırlar."
  },
  {
    id: "js-med-6", category: "JavaScript", topic: "Döngüler", type: "code-reading", difficulty: "medium",
    question: "Bu döngü kaç kere çalışır?",
    codeSnippet: "for(let i=0; i<3; i++) {\n  console.log(i);\n}", options: ["2", "3", "4", "Sonsuz"], answer: 1,
    explanation: "i sırasıyla 0, 1, 2 değerlerini alır ve 3 kez çalışır."
  },
  {
    id: "js-med-7", category: "JavaScript", topic: "Zamanlayıcılar", type: "multiple-choice", difficulty: "medium",
    question: "Bir fonksiyonun 2 saniye sonra sadece bir kez çalışmasını sağlamak için hangisi kullanılır?",
    codeSnippet: null, options: ["setInterval", "setTimeout", "delay", "wait"], answer: 1,
    explanation: "setTimeout belirtilen süre gecikmeli olarak kodu sadece bir kez çalıştırır."
  },
  {
    id: "js-med-8", category: "JavaScript", topic: "Objeler", type: "code-reading", difficulty: "medium",
    question: "Objenin 'yas' değerine erişmek için hangisi kullanılamaz?",
    codeSnippet: "const kisi = { ad: 'Ali', yas: 20 };", options: ["kisi.yas", "kisi['yas']", "kisi[yas]", "Tümüyle erişilir"], answer: 2,
    explanation: "kisi[yas] yazımında yas adında bir değişken aranır. Tırnak içinde 'yas' yazılmalıdır."
  },
  {
    id: "js-med-9", category: "JavaScript", topic: "Diziler", type: "multiple-choice", difficulty: "medium",
    question: "Bir dizideki tüm elemanları gezmek (loop) için hangisi kullanılır?",
    codeSnippet: null, options: ["forEach", "concat", "split", "join"], answer: 0,
    explanation: "forEach metodu, dizinin her bir elemanı için belirtilen fonksiyonu çalıştırır."
  },
  {
    id: "js-med-10", category: "JavaScript", topic: "Olaylar", type: "true-false", difficulty: "medium",
    question: "e.preventDefault() fonksiyonu, bir formun varsayılan submit (sayfayı yenileme) davranışını iptal eder.",
    codeSnippet: null, options: ["Doğru", "Yanlış"], answer: 0,
    explanation: "preventDefault(), tarayıcının o olaya ait varsayılan davranışını durdurur."
  },

  // ZOR
  {
    id: "js-hard-1", category: "JavaScript", topic: "Diziler", type: "code-reading", difficulty: "hard",
    question: "Aşağıdaki map işleminin sonucu nedir?",
    codeSnippet: "const arr = [1, 2, 3];\nconst res = arr.map(x => x * 2);\nconsole.log(res);", options: ["[1, 2, 3]", "[2, 4, 6]", "6", "undefined"], answer: 1,
    explanation: "map() fonksiyonu orijinal diziyi değiştirmez, dönen değerlerden yeni bir dizi oluşturur."
  },
  {
    id: "js-hard-2", category: "JavaScript", topic: "Asenkron", type: "multiple-choice", difficulty: "hard",
    question: "Asenkron işlemlerde bir Promisenin sonucunu beklemek için fonksiyonun başına ne yazılmalıdır?",
    codeSnippet: null, options: ["await", "defer", "async", "promise"], answer: 2,
    explanation: "İçinde 'await' kullanılacak bir fonksiyonun başına 'async' anahtar kelimesi yazılmalıdır."
  },
  {
    id: "js-hard-3", category: "JavaScript", topic: "DOM", type: "code-reading", difficulty: "hard",
    question: "Aşağıdaki işlem neyi hedefler?",
    codeSnippet: "document.querySelectorAll('.kutu')[1].style.color = 'red';", options: ["Sadece ilk .kutu elemanını kırmızı yapar.", "Tüm .kutu elemanlarını kırmızı yapar.", "İkinci .kutu elemanının rengini kırmızı yapar.", "Hata verir."], answer: 2,
    explanation: "querySelectorAll, NodeList döner ve diziler gibi 0 tabanlıdır. [1] indeksi ikinci elemanı ifade eder."
  },
  {
    id: "js-hard-4", category: "JavaScript", topic: "Kapsam", type: "code-reading", difficulty: "hard",
    question: "Bu kod çalıştırıldığında sonuç ne olur?",
    codeSnippet: "var x = 1;\nfunction test() {\n  var x = 2;\n}\ntest();\nconsole.log(x);", options: ["1", "2", "undefined", "Hata"], answer: 0,
    explanation: "test() içindeki x sadece o fonksiyon içinde yaşar. Dışarıdaki global x değişmez."
  },
  {
    id: "js-hard-5", category: "JavaScript", topic: "Mantıksal", type: "true-false", difficulty: "hard",
    question: "JavaScript'te '0', '', null, ve undefined ifadeleri koşullarda false (falsy) olarak değerlendirilir.",
    codeSnippet: null, options: ["Doğru", "Yanlış"], answer: 0,
    explanation: "Bu değerler mantıksal sorgularda 'falsy' (yanlış) kabul edilen temel değerlerdir."
  },
  {
    id: "js-hard-6", category: "JavaScript", topic: "Obje Referansı", type: "code-reading", difficulty: "hard",
    question: "Kodun çıktısı nedir?",
    codeSnippet: "let a = { deger: 10 };\nlet b = a;\nb.deger = 20;\nconsole.log(a.deger);", options: ["10", "20", "undefined", "Hata"], answer: 1,
    explanation: "Objeler referans tiplidir. a ve b aynı bellekteki aynı objeyi gösterir. Birinde yapılan değişiklik diğerini de etkiler."
  },
  {
    id: "js-hard-7", category: "JavaScript", topic: "Diziler", type: "multiple-choice", difficulty: "hard",
    question: "Bir diziden belirli bir koşulu sağlayan elemanları alıp YENİ BİR DİZİ oluşturmak için hangi metod kullanılır?",
    codeSnippet: null, options: ["map", "reduce", "filter", "find"], answer: 2,
    explanation: "filter() fonksiyonu, testi geçen elemanlarla yeni bir dizi döndürür."
  },
  {
    id: "js-hard-8", category: "JavaScript", topic: "Hoisting", type: "code-reading", difficulty: "hard",
    question: "Bu kodun konsol çıktısı nedir?",
    codeSnippet: "console.log(a);\nvar a = 5;", options: ["5", "undefined", "ReferenceError (Hata)", "null"], answer: 1,
    explanation: "var ile tanımlanan değişkenler hoisted (yukarı taşınır) edilir fakat atamalar taşınmaz. Bu yüzden a tanımlıdır ama içi boştur (undefined)."
  },

  // ==========================================
  // BOOTSTRAP SORULARI
  // ==========================================
  // KOLAY
  {
    id: "bs-easy-1", category: "Bootstrap", topic: "Izgara (Grid)", type: "multiple-choice", difficulty: "easy",
    question: "Bootstrap grid sistemi bir satırı maksimum kaç eşit sütuna böler?",
    codeSnippet: null, options: ["10", "12", "16", "24"], answer: 1,
    explanation: "Bootstrap grid sistemi varsayılan olarak ekranı 12 eşit parçaya (sütuna) böler."
  },
  {
    id: "bs-easy-2", category: "Bootstrap", topic: "Konteyner", type: "multiple-choice", difficulty: "easy",
    question: "İçeriği ekranın tam ortasında hizalayan ve kenarlardan boşluk bırakan ana kapsayıcı sınıf hangisidir?",
    codeSnippet: null, options: [".container-fluid", ".container", ".wrapper", ".box"], answer: 1,
    explanation: ".container sınıfı sabit genişlikli ve ortalanmış bir kapsayıcı oluşturur."
  },
  {
    id: "bs-easy-3", category: "Bootstrap", topic: "Butonlar", type: "code-reading", difficulty: "easy",
    question: "Bir butonu 'Kırmızı' renkli (Tehlike) yapmak için hangi sınıf kullanılır?",
    codeSnippet: "<button class=\"btn ____\">Sil</button>", options: ["btn-danger", "btn-red", "btn-warning", "btn-error"], answer: 0,
    explanation: "Bootstrap'te tehlike veya iptal işlemleri için 'btn-danger' sınıfı kullanılır."
  },
  {
    id: "bs-easy-4", category: "Bootstrap", topic: "Metinler", type: "true-false", difficulty: "easy",
    question: "Metni kalın (bold) yapmak için Bootstrap'te 'fw-bold' sınıfı kullanılır.",
    codeSnippet: null, options: ["Doğru", "Yanlış"], answer: 0,
    explanation: "Font Weight (fw) serisi sınıflardan 'fw-bold' metni kalınlaştırır."
  },
  {
    id: "bs-easy-5", category: "Bootstrap", topic: "Boşluklar", type: "multiple-choice", difficulty: "easy",
    question: "Dış boşluk (margin) eklemek için kullanılan harf hangisidir?",
    codeSnippet: null, options: ["p", "m", "d", "b"], answer: 1,
    explanation: "'m' margin (dış boşluk), 'p' ise padding (iç boşluk) için kullanılır."
  },

  // ORTA
  {
    id: "bs-med-1", category: "Bootstrap", topic: "Izgara (Grid)", type: "code-reading", difficulty: "medium",
    question: "Aşağıdaki sütun masaüstü ekranda (md) sayfanın yüzde kaçını kaplar?",
    codeSnippet: "<div class=\"col-md-6\"></div>", options: ["%100", "%25", "%50", "%60"], answer: 2,
    explanation: "12 sütunluk sistemde 'col-6', genişliğin tam yarısıdır (%50)."
  },
  {
    id: "bs-med-2", category: "Bootstrap", topic: "Boşluklar", type: "code-reading", difficulty: "medium",
    question: "'mt-4' sınıfının anlamı nedir?",
    codeSnippet: "<div class=\"mt-4\">İçerik</div>", options: ["Margin Top (Üstten dış boşluk) Seviye 4", "Margin Total (Tüm yönlerden dış boşluk) 4px", "Padding Top (Üstten iç boşluk) Seviye 4", "Metni 4px yukarı kaydırır"], answer: 0,
    explanation: "'m' margin, 't' top (üst) anlamına gelir. 4 ise Bootstrap'in boşluk ölçeğidir."
  },
  {
    id: "bs-med-3", category: "Bootstrap", topic: "Kartlar", type: "multiple-choice", difficulty: "medium",
    question: "Bootstrap kart (Card) yapısında gövde bölümünü oluşturmak için hangi sınıf kullanılır?",
    codeSnippet: null, options: [".card-content", ".card-body", ".card-main", ".card-text"], answer: 1,
    explanation: ".card sınıfının içerisindeki asıl içerik alanı .card-body içine yazılır."
  },
  {
    id: "bs-med-4", category: "Bootstrap", topic: "Responsive", type: "true-false", difficulty: "medium",
    question: "Bootstrap 5 sürümü, önceki sürümler gibi sayfaya mutlaka jQuery kütüphanesini dahil etmeyi zorunlu kılar.",
    codeSnippet: null, options: ["Doğru", "Yanlış"], answer: 1,
    explanation: "Bootstrap 5 ile jQuery bağımlılığı tamamen kaldırılmış, yerine saf (Vanilla) JavaScript getirilmiştir."
  },
  {
    id: "bs-med-5", category: "Bootstrap", topic: "Hizalama", type: "multiple-choice", difficulty: "medium",
    question: "Flexbox kullanarak içindeki elemanları dikeyde ve yatayda tam ortalamak için hangisi kullanılır?",
    codeSnippet: null, options: ["d-flex justify-content-center align-items-center", "text-center center-block", "margin-auto float-center", "align-middle text-middle"], answer: 0,
    explanation: "d-flex ile flex başlatılır, justify-content-center yatayda, align-items-center dikeyde ortalar."
  },

  // ZOR
  {
    id: "bs-hard-1", category: "Bootstrap", topic: "Izgara (Grid)", type: "code-reading", difficulty: "hard",
    question: "Ekranda küçük (sm) cihazlarda 12, orta (md) cihazlarda 6, büyük (lg) cihazlarda 4 sütun yer kaplaması için hangi sınıflar yazılmalıdır?",
    codeSnippet: "<div class=\"____\">Kutu</div>", options: ["col-12 col-6 col-4", "col-sm-12 col-md-6 col-lg-4", "col-xs-12 col-m-6 col-l-4", "col-sm col-md col-lg"], answer: 1,
    explanation: "Bootstrap'in responsive prefixleri sırasıyla -sm, -md, -lg, -xl şeklindedir."
  },
  {
    id: "bs-hard-2", category: "Bootstrap", topic: "Bileşenler", type: "multiple-choice", difficulty: "hard",
    question: "Bir Modal penceresinin dışarı tıklanarak kapanmasını engellemek için bileşene hangi özellik eklenir?",
    codeSnippet: null, options: ["data-bs-backdrop=\"static\"", "data-keyboard=\"false\"", "modal-locked", "backdrop=\"none\""], answer: 0,
    explanation: "data-bs-backdrop=\"static\" özelliği, kullanıcı arka plana tıkladığında modalın kapanmamasını sağlar."
  },
  {
    id: "bs-hard-3", category: "Bootstrap", topic: "Renkler", type: "true-false", difficulty: "hard",
    question: "Koyu temalı bir arayüzde yazının zeminle bütünleşip kaybolmaması için .text-bg-dark sınıfı kullanılabilir.",
    codeSnippet: null, options: ["Doğru", "Yanlış"], answer: 0,
    explanation: ".text-bg-* sınıfları, arkaplanı belirlerken yazı rengini otomatik olarak kontrast oluşturacak şekilde (siyah veya beyaz) ayarlar."
  },
  {
    id: "bs-hard-4", category: "Bootstrap", topic: "Display", type: "code-reading", difficulty: "hard",
    question: "Aşağıdaki sınıf ne işe yarar?",
    codeSnippet: "<div class=\"d-none d-md-block\">...</div>", options: ["Küçük ekranlarda gizlenir, md ve üzeri ekranlarda görünür (block).", "Sadece md ekranda gizlenir.", "Tüm ekranlarda gizlenir.", "Tüm ekranlarda block olarak görünür."], answer: 0,
    explanation: "Önce mobilde (d-none) gizlenir, sonra medium ekran kırılımında görünür hale (d-md-block) gelir."
  },

  // ==========================================
  // JQUERY SORULARI
  // ==========================================
  // KOLAY
  {
    id: "jq-easy-1", category: "jQuery", topic: "Seçiciler", type: "multiple-choice", difficulty: "easy",
    question: "jQuery nesnesi oluşturmak için genellikle hangi işaret kullanılır?",
    codeSnippet: null, options: ["#", "&", "$", "@"], answer: 2,
    explanation: "jQuery'nin temel fonksiyonu $ işaretidir (jQuery fonksiyonunun kısa adıdır)."
  },
  {
    id: "jq-easy-2", category: "jQuery", topic: "Seçiciler", type: "code-reading", difficulty: "easy",
    question: "ID'si 'baslik' olan HTML elemanını seçmek için hangi kod kullanılır?",
    codeSnippet: null, options: ["$('.baslik')", "$('#baslik')", "$('baslik')", "$('<baslik>')"], answer: 1,
    explanation: "CSS'de olduğu gibi ID seçicilerde '#' işareti kullanılır."
  },
  {
    id: "jq-easy-3", category: "jQuery", topic: "Olaylar", type: "multiple-choice", difficulty: "easy",
    question: "Bir elemana tıklandığında işlem yapmak için hangi jQuery metodu kullanılır?",
    codeSnippet: null, options: [".on() veya .click()", ".tap()", ".touch()", ".press()"], answer: 0,
    explanation: "jQuery'de tıklama olayları .click() metodu veya .on('click', ...) ile yakalanır."
  },
  {
    id: "jq-easy-4", category: "jQuery", topic: "Hazırlık", type: "true-false", difficulty: "easy",
    question: "$(document).ready() metodu, HTML belgesi tamamen yüklendikten sonra kodların çalışmasını garantiler.",
    codeSnippet: null, options: ["Doğru", "Yanlış"], answer: 0,
    explanation: "DOM ağacı oluşturulmadan JS kodlarının çalışıp hata vermemesi için ready() içine yazılır."
  },

  // ORTA
  {
    id: "jq-med-1", category: "jQuery", topic: "DOM", type: "code-reading", difficulty: "medium",
    question: "Bu kod HTML elemanına ne yapar?",
    codeSnippet: "$('p').hide();", options: ["Paragrafı siler.", "Paragrafı gizler (display: none).", "Paragrafın rengini görünmez yapar.", "Paragrafı küçültür."], answer: 1,
    explanation: ".hide() metodu, seçili elemanın CSS display özelliğini 'none' yapar."
  },
  {
    id: "jq-med-2", category: "jQuery", topic: "İçerik", type: "multiple-choice", difficulty: "medium",
    question: "Bir input elemanının içine yazılan değeri (value) okumak için hangi metod kullanılır?",
    codeSnippet: null, options: [".text()", ".html()", ".val()", ".content()"], answer: 2,
    explanation: "Form elemanlarının (input, select, textarea) değerleri .val() metodu ile okunur."
  },
  {
    id: "jq-med-3", category: "jQuery", topic: "CSS Sınıfları", type: "code-reading", difficulty: "medium",
    question: "Eğer bir eleman 'aktif' sınıfına sahipse silen, değilse ekleyen jQuery metodu hangisidir?",
    codeSnippet: "$('#buton').____('aktif');", options: ["addClass", "switchClass", "toggleClass", "removeClass"], answer: 2,
    explanation: "toggleClass metodu, belirtilen sınıf varsa çıkarır, yoksa ekler (aç/kapat mantığı)."
  },
  {
    id: "jq-med-4", category: "jQuery", topic: "Efektler", type: "true-false", difficulty: "medium",
    question: ".fadeIn() metodu, elemanı yavaşça yukarı doğru kaydırarak gizler.",
    codeSnippet: null, options: ["Doğru", "Yanlış"], answer: 1,
    explanation: "Yanlış. .fadeIn() elemanı yavaşça şeffaflıktan görünüre doğru getirir. Yukarı doğru kaydırma işlemi slideUp() ile yapılır."
  },

  // ZOR
  {
    id: "jq-hard-1", category: "jQuery", topic: "Zincirleme", type: "code-reading", difficulty: "hard",
    question: "jQuery Zincirleme (Chaining) mantığına göre aşağıdaki kod doğru mudur?",
    codeSnippet: "$('#kutu').css('color', 'red').slideUp(2000).slideDown(2000);", options: ["Doğrudur, art arda efektler uygular.", "Yanlıştır, her metod ayrı satırda yazılmalıdır.", "Yanlıştır, css ve animasyon aynı anda zincirlenemez.", "Doğrudur ancak sadece css çalışır."], answer: 0,
    explanation: "jQuery metodları aynı obje üzerinden döndükleri için art arda zincirleme yazılmaları performanslı ve doğru bir kullanımdır."
  },
  {
    id: "jq-hard-2", category: "jQuery", topic: "Ajax", type: "multiple-choice", difficulty: "hard",
    question: "Sunucudan asenkron veri çekmek için kullanılan en temel jQuery metodu hangisidir?",
    codeSnippet: null, options: ["$.fetch()", "$.ajax()", "$.request()", "$.pull()"], answer: 1,
    explanation: "$.ajax() metodu (veya türevleri olan $.get, $.post) asenkron HTTP istekleri atmak için kullanılır."
  },
  {
    id: "jq-hard-3", category: "jQuery", topic: "Ağaç Dolaşımı", type: "code-reading", difficulty: "hard",
    question: "Aşağıdaki kod parçası ne yapar?",
    codeSnippet: "$('span').parent().addClass('hedef');", options: ["span elemanının kendisine 'hedef' sınıfını ekler.", "span elemanının bir üst kapsayıcısına (parent) 'hedef' sınıfını ekler.", "span elemanının içindeki çocuk elemanlara ekler.", "span elemanının kardeşlerine ekler."], answer: 1,
    explanation: ".parent() metodu, seçili elemanın DOM ağacında bir üst düğümünü (ana kapsayıcısını) seçer."
  },

  // ==========================================
  // XML SORULARI
  // ==========================================
  // KOLAY
  {
    id: "xml-easy-1", category: "XML", topic: "Kavramlar", type: "multiple-choice", difficulty: "easy",
    question: "XML'in açılımı nedir?",
    codeSnippet: null, options: ["eXtra Modern Link", "eXtensible Markup Language", "X-Markup Logic", "eXecutable Machine Language"], answer: 1,
    explanation: "XML, 'Genişletilebilir İşaretleme Dili' (eXtensible Markup Language) anlamına gelir."
  },
  {
    id: "xml-easy-2", category: "XML", topic: "Kavramlar", type: "true-false", difficulty: "easy",
    question: "XML tıpkı HTML gibi sadece metinlerin rengini, boyutunu ve web'de nasıl görüneceğini belirlemek için kullanılır.",
    codeSnippet: null, options: ["Doğru", "Yanlış"], answer: 1,
    explanation: "Yanlış. HTML görünüm için, XML ise veriyi yapılandırmak ve taşımak için kullanılır."
  },
  {
    id: "xml-easy-3", category: "XML", topic: "Etiketler", type: "code-reading", difficulty: "easy",
    question: "Aşağıdakilerden hangisi doğru bir XML etiket kapatma örneğidir?",
    codeSnippet: null, options: ["<kitap>Suç ve Ceza", "<kitap>Suç ve Ceza</kitap>", "</kitap>Suç ve Ceza<kitap>", "{kitap}Suç ve Ceza{/kitap}"], answer: 1,
    explanation: "XML'de her açılan etiket (<kitap>) aynı isimle bir kapanış etiketine (</kitap>) sahip olmak zorundadır."
  },

  // ORTA
  {
    id: "xml-med-1", category: "XML", topic: "Sözdizimi", type: "multiple-choice", difficulty: "medium",
    question: "XML belgelerinde her zaman bulunması GEREKEN yapısal kural nedir?",
    codeSnippet: null, options: ["Birden fazla root (kök) eleman bulunması", "CSS kodlarının içine yazılması", "Tek bir adet root (kök) elemanı içermesi", "Tüm etiketlerin büyük harfle yazılması"], answer: 2,
    explanation: "Geçerli bir XML belgesi (Well-formed), içerideki tüm elemanları sarmalayan TEK bir kök (root) elemanına sahip olmalıdır."
  },
  {
    id: "xml-med-2", category: "XML", topic: "Öznitelikler", type: "code-reading", difficulty: "medium",
    question: "XML öznitelikleri (attributes) yazılırken hangi kural kesinlikle uygulanmalıdır?",
    codeSnippet: "<kisi yas=25>Ali</kisi>", options: ["Öznitelik değerleri mutlaka tırnak işareti içinde yazılmalıdır.", "Öznitelikler sadece kök elemana yazılabilir.", "Öznitelikler rakam içeremez.", "Böyle bir kural yoktur."], answer: 0,
    explanation: "XML'de tüm attribute değerleri çift veya tek tırnak (yas=\"25\") içinde olmak zorundadır."
  },
  {
    id: "xml-med-3", category: "XML", topic: "Sözdizimi", type: "true-false", difficulty: "medium",
    question: "XML etiketleri büyük/küçük harfe duyarlıdır (Case-sensitive).",
    codeSnippet: null, options: ["Doğru", "Yanlış"], answer: 0,
    explanation: "Doğru. <Mesaj> ile <mesaj> XML kurallarına göre birbirinden tamamen farklı iki etikettir."
  },

  // ZOR
  {
    id: "xml-hard-1", category: "XML", topic: "Bildirim", type: "code-reading", difficulty: "hard",
    question: "Standart bir XML belgesinin en üstünde (ilk satırında) yer alması gereken XML Prolog (bildirim) kodu hangisidir?",
    codeSnippet: null, options: ["<!DOCTYPE xml>", "<?xml version=\"1.0\" encoding=\"UTF-8\"?>", "<html xml=\"true\">", "<#xml format=\"standart\">"], answer: 1,
    explanation: "XML Prolog satırı <?xml ... ?> formatında başlar ve belgenin XML versiyonunu ve karakter kodlamasını belirtir."
  },
  {
    id: "xml-hard-2", category: "XML", topic: "Doğrulama", type: "multiple-choice", difficulty: "hard",
    question: "Bir XML belgesinin yapısını, kurallarını ve veri tiplerini tanımlayarak doğrulamasını (Validation) sağlayan yapı hangisidir?",
    codeSnippet: null, options: ["XML CSS", "XSLT", "XSD (XML Schema Definition)", "XPath"], answer: 2,
    explanation: "XSD veya DTD (Document Type Definition), XML dosyalarının kurallara uygun olup olmadığını denetleyen şema tanımlama dilleridir."
  },

  // ==========================================
  // JSON SORULARI
  // ==========================================
  // KOLAY
  {
    id: "json-easy-1", category: "JSON", topic: "Kavramlar", type: "multiple-choice", difficulty: "easy",
    question: "JSON'un açılımı aşağıdakilerden hangisidir?",
    codeSnippet: null, options: ["JavaScript Online Network", "Java Standard Object Notation", "JavaScript Object Notation", "Java Syntax Ordered Nodes"], answer: 2,
    explanation: "JSON, JavaScript Object Notation (JavaScript Nesne Gösterimi) anlamına gelir."
  },
  {
    id: "json-easy-2", category: "JSON", topic: "Sözdizimi", type: "code-reading", difficulty: "easy",
    question: "Aşağıdakilerden hangisi geçerli bir JSON nesnesi başlangıcıdır?",
    codeSnippet: null, options: ["( ... )", "[ ... ]", "< ... >", "{ ... }"], answer: 3,
    explanation: "JSON nesneleri (objects) süslü parantezler {} arasında tanımlanır."
  },
  {
    id: "json-easy-3", category: "JSON", topic: "Sözdizimi", type: "true-false", difficulty: "easy",
    question: "JSON standardında hem anahtarlar (keys) hem de string değerler (values) her zaman ÇİFT TIRNAK içinde yazılmalıdır.",
    codeSnippet: null, options: ["Doğru", "Yanlış"], answer: 0,
    explanation: "Doğru. JSON'da tek tırnak (') kullanmak geçersizdir, mutlaka çift tırnak (\") kullanılmalıdır."
  },

  // ORTA
  {
    id: "json-med-1", category: "JSON", topic: "Metotlar", type: "multiple-choice", difficulty: "medium",
    question: "JavaScript'te bir JavaScript objesini (object), JSON metin formatına (string) çevirmek için hangi fonksiyon kullanılır?",
    codeSnippet: null, options: ["JSON.parse()", "JSON.stringify()", "JSON.toString()", "JSON.convert()"], answer: 1,
    explanation: "JSON.stringify() JS nesnelerini string (metin) formata çevirerek sunucuya gönderime hazır hale getirir."
  },
  {
    id: "json-med-2", category: "JSON", topic: "Metotlar", type: "code-reading", difficulty: "medium",
    question: "Sunucudan gelen bir JSON metnini, JavaScript'te kullanılabilir bir nesneye (object) dönüştüren fonksiyon nedir?",
    codeSnippet: "const jsNesnesi = JSON._____(gelenMetin);", options: ["parse", "decode", "stringify", "objectify"], answer: 0,
    explanation: "JSON.parse(), JSON formatlı stringi alıp JavaScript objesine dönüştürür."
  },
  {
    id: "json-med-3", category: "JSON", topic: "Veri Tipleri", type: "true-false", difficulty: "medium",
    question: "JSON veri formatı fonksiyonları (function) ve Date (Tarih) objelerini doğrudan destekler.",
    codeSnippet: null, options: ["Doğru", "Yanlış"], answer: 1,
    explanation: "Yanlış. JSON fonksiyon, undefined veya Date objelerini desteklemez. Sadece string, number, boolean, array, object ve null destekler."
  },

  // ZOR
  {
    id: "json-hard-1", category: "JSON", topic: "Hatalar", type: "code-reading", difficulty: "hard",
    question: "Aşağıdaki JSON verisinde yapılan sözdizimi hatası nedir?",
    codeSnippet: "{\n  \"isim\": \"Ahmet\",\n  \"yas\": 25,\n}", options: ["Sayısal değer tırnaksız yazılmış.", "Süslü parantezler kullanılmış.", "Son elemandan (25) sonra virgül bırakılmış.", "Hata yoktur."], answer: 2,
    explanation: "JSON standardında son özellikten (property) sonra asla virgül konulmaz. Trailing comma hatası verir."
  },
  {
    id: "json-hard-2", category: "JSON", topic: "Diziler", type: "multiple-choice", difficulty: "hard",
    question: "JSON formatında bir dizi (array) içerisinde farklı veri türleri (string, number, boolean) barındırılabilir mi?",
    codeSnippet: "[\"Ahmet\", 25, true]", options: ["Evet, karışık veri türleri barındırılabilir.", "Hayır, dizi elemanlarının tamamı aynı türde olmalıdır.", "Sadece sayılar ve metinler karışık kullanılabilir.", "JSON dizileri desteklemez."], answer: 0,
    explanation: "JavaScript ve JSON'da diziler dinamik tiplidir, farklı veri tiplerindeki elemanları aynı dizi içinde tutabilirler."
  }
];
