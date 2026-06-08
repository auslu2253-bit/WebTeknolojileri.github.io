const topics = [
  // ==========================================
  // JAVASCRIPT TOPICS (14 topics)
  // ==========================================
  {
    id: "js-intro",
    category: "JavaScript",
    title: "JavaScript Giriş",
    summary: "JavaScript, web sayfalarına dinamik özellikler kazandırmak için kullanılan hafif ve yorumlanan bir programlama dilidir. HTML ve CSS ile birlikte modern web geliştirmenin üç temel sütunundan biridir. JavaScript istemci tarafında (tarayıcıda) çalışarak kullanıcı etkileşimlerini yakalar, DOM elemanlarını günceller ve sunucu isteklerini yönetir. Günümüzde Node.js sayesinde sunucu tarafında da yaygın olarak kullanılmaktadır.",
    points: [
      "Tarayıcılar tarafından doğrudan yorumlanabilen tek programlama dilidir.",
      "Nesne yönelimli, fonksiyonel ve olay odaklı programlama paradigmalarını destekler.",
      "İstemci tarafında (Client-Side) sayfa yeniden yüklenmeden içerik güncellemeye olanak tanır."
    ],
    code: `// Konsola mesaj yazdırma
console.log("JavaScript Dünyasına Hoş Geldiniz!");

// HTML içeriğini dinamik olarak değiştirme
document.getElementById("demo").innerHTML = "Merhaba JS!";`,
    codeLanguage: "javascript",
    notes: "JavaScript'in Java diliyle ismi dışında doğrudan bir ilişkisi yoktur. İkisi tamamen farklı dillerdir."
  },
  {
    id: "js-variables",
    category: "JavaScript",
    title: "Değişkenler",
    summary: "JavaScript'te değişkenler veri saklamak için kullanılan konteynerlerdir. Değişken tanımlamak için 'var', 'let' ve 'const' anahtar kelimeleri kullanılır. ES6 ile gelen 'let' blok düzeyinde kapsam (block scope) sağlarken, 'const' sabit değerler için kullanılır ve sonradan değiştirilemez. Eski 'var' kelimesi ise fonksiyon düzeyinde kapsam (function scope) sunar ve 'hoisting' özelliğine sahiptir.",
    points: [
      "let: Blok kapsama sahiptir, değeri daha sonra yeniden atanabilir.",
      "const: Sabit tanımlamaları için kullanılır, değeri sonradan değiştirilemez.",
      "var: Eski yöntemdir, hoisting nedeniyle beklenmedik hatalara yol açabilir."
    ],
    code: `let userName = "Ahmet";
const pi = 3.14159;
var age = 25; // Eski tip tanımlama

userName = "Mehmet"; // Geçerli
// pi = 3.14; // Hata! const değiştirilemez.`,
    codeLanguage: "javascript",
    notes: "Temiz kod yazımı için modern JS'te 'var' kullanımı önerilmez. Değeri değişmeyecekse her zaman 'const', değişecekse 'let' tercih edilmelidir."
  },
  {
    id: "js-datatypes",
    category: "JavaScript",
    title: "Veri Tipleri",
    summary: "JavaScript, dinamik tipli (dynamically typed) bir dildir. Yani bir değişkenin türü tanımlanırken belirtilmez ve çalışma zamanında atanan değere göre otomatik olarak belirlenir. JavaScript'te veri tipleri 'Primitive' (İlkel) ve 'Reference' (Referans) tipler olarak ikiye ayrılır. İlkel tipler bellekte doğrudan değeri tutarken, referans tipler değerin bellekteki adresini işaret eder.",
    points: [
      "Primitive Tipler: String, Number, Boolean, Undefined, Null, Symbol, BigInt.",
      "Reference Tipler: Object, Array, Function.",
      "typeof operatörü kullanılarak bir değişkenin tipi öğrenilebilir."
    ],
    code: `let text = "Merhaba"; // String
let score = 98.5;     // Number
let isActive = true;  // Boolean
let data;             // Undefined (tanımsız)
let user = null;      // Null (boş)

console.log(typeof text);  // "string"
console.log(typeof score); // "number"`,
    codeLanguage: "javascript",
    notes: "null veri tipinin 'typeof null' ile kontrol edildiğinde 'object' dönmesi JavaScript'in tarihi bir tasarım hatasıdır."
  },
  {
    id: "js-operators",
    category: "JavaScript",
    title: "Operatörler",
    summary: "JavaScript'te operatörler, değişkenler ve değerler üzerinde işlemler yapmak için kullanılır. Aritmetik, atama, karşılaştırma, mantıksal, bit düzeyinde ve koşullu (ternary) operatörler mevcuttur. Eşitlik karşılaştırmalarında '==' değeri kontrol ederken, '===' hem değeri hem de veri tipini kontrol eder (strict equality). Veri güvenliği için her zaman '===' kullanılması önerilir.",
    points: [
      "Aritmetik: +, -, *, /, %, ++, --",
      "Karşılaştırma: ==, ===, !=, !==, >, <, >=, <=",
      "Mantıksal: && (VE), || (VEYA), ! (DEĞİL)"
    ],
    code: `let x = 5;
let y = "5";

console.log(x == y);  // true (Değerleri aynı)
console.log(x === y); // false (Tipleri farklı: sayı vs string)

let isAdult = (x > 18) ? "Yetişkin" : "Çocuk"; // Ternary`,
    codeLanguage: "javascript",
    notes: "'+' operatörü string veri tipleriyle kullanıldığında toplama değil, birleştirme (concatenation) işlemi yapar."
  },
  {
    id: "js-conditions",
    category: "JavaScript",
    title: "Koşullar",
    summary: "Koşullu ifadeler, program akışını belirli şartlara göre yönlendirmek için kullanılır. JavaScript'te 'if', 'else if', 'else' ve 'switch-case' yapıları mevcuttur. Belirtilen koşul doğru (true) ise if bloğundaki kod, yanlış (false) ise else bloğundaki kod çalıştırılır. Çoklu durum kontrollerinde ise daha temiz bir kod yapısı sunan switch-case ifadesi tercih edilir.",
    points: [
      "if-else yapısı boolean (doğru/yanlış) sonuçlara göre dallanma sağlar.",
      "Tek satırlık basit koşullar için 'Ternary Operatörü' kullanılabilir.",
      "switch-case ifadelerinde eşleşen durumdan sonra akışı durdurmak için 'break' kullanılmalıdır."
    ],
    code: `let note = 75;

if (note >= 85) {
    console.log("Pekiyi");
} else if (note >= 50) {
    console.log("Geçti");
} else {
    console.log("Kaldı");
}`,
    codeLanguage: "javascript",
    notes: "Koşul bloklarında 0, empty string (\"\"), null, undefined ve NaN ifadeleri her zaman 'false' (falsy) kabul edilir."
  },
  {
    id: "js-loops",
    category: "JavaScript",
    title: "Döngüler",
    summary: "Döngüler, belirli bir kod bloğunun belirli bir koşul sağlandığı sürece tekrar tekrar çalıştırılmasını sağlar. JavaScript'te 'for', 'while', 'do-while' döngülerinin yanı sıra nesneler ve diziler üzerinde kolayca dönmek için geliştirilmiş modern 'for-in' (nesne özellikleri için) ve 'for-of' (dizi elemanları için) döngüleri bulunur.",
    points: [
      "for: Döngü başlangıç, koşul ve artış adımı bilindiğinde tercih edilir.",
      "while: Koşul doğru olduğu sürece döngüyü sürdürür.",
      "for-of: Dizi elemanlarına doğrudan erişmek için en kullanışlı modern döngüdür."
    ],
    code: `// Klasik for döngüsü
for (let i = 0; i < 3; i++) {
    console.log("Sayı: " + i);
}

// Modern for-of döngüsü
const meyveler = ["Elma", "Muz", "Çilek"];
for (let meyve of meyveler) {
    console.log(meyve);
}`,
    codeLanguage: "javascript",
    notes: "Döngülerde koşulun hiçbir zaman sonlanmaması 'sonsuz döngü' (infinite loop) hatasına yol açar ve tarayıcıyı kilitler."
  },
  {
    id: "js-functions",
    category: "JavaScript",
    title: "Fonksiyonlar",
    summary: "Fonksiyonlar, belirli bir görevi yerine getirmek üzere tasarlanmış, çağrıldığında çalışan yeniden kullanılabilir kod bloklarıdır. JavaScript'te fonksiyonlar 'function' anahtar kelimesiyle tanımlanır. ES6 ile birlikte daha kısa yazım sağlayan 'Arrow Functions' (Ok Fonksiyonları) dile eklenmiştir. Fonksiyonlar parametre alabilir ve çağrıldıkları yere 'return' ifadesiyle değer döndürebilirler.",
    points: [
      "Kod tekrarını önler ve uygulamanın modüler olmasını sağlar.",
      "Arrow Function yapısı lexical 'this' bağlamına sahiptir ve kodu sadeleştirir.",
      "JavaScript'te fonksiyonlar birinci sınıf vatandaştır (değişkenlere atanabilir, argüman olarak iletilebilir)."
    ],
    code: `// Geleneksel fonksiyon
function topla(a, b) {
    return a + b;
}

// Modern Arrow Function
const carp = (a, b) => a * b;

console.log(topla(5, 3)); // 8
console.log(carp(4, 2));  // 8`,
    codeLanguage: "javascript",
    notes: "Arrow function fonksiyonlarında 'this' kelimesi fonksiyonun kendi bağlamını değil, tanımlandığı üst kapsamın (parent scope) 'this' değerini taşır."
  },
  {
    id: "js-arrays",
    category: "JavaScript",
    title: "Diziler",
    summary: "Diziler (Arrays), tek bir değişken içerisinde birden fazla değeri sıralı olarak saklamamızı sağlayan özel nesnelerdir. JavaScript dizileri farklı veri türlerini bir arada barındırabilir ve dinamik olarak büyüyebilir. Diziler 0 tabanlı indeksleme kullanır. ES5 ve ES6 ile birlikte dizileri manipüle etmek için çok güçlü yerleşik metotlar (map, filter, reduce, find, forEach vb.) eklenmiştir.",
    points: [
      "Eleman ekleme/çıkarma: push(), pop(), shift(), unshift()",
      "Dönüştürme ve filtreleme: map(), filter() yeni bir dizi döndürür.",
      "Dizi uzunluğu 'length' özelliği ile dinamik olarak takip edilir."
    ],
    code: `let sayilar = [1, 2, 3, 4, 5];

// Çift sayıları filtrele ve 2 ile çarp
let yeniDizi = sayilar
    .filter(x => x % 2 === 0)
    .map(x => x * 2);

console.log(yeniDizi); // [4, 8]`,
    codeLanguage: "javascript",
    notes: "map() ve filter() metotları orijinal diziyi değiştirmez (immutable), işlemin sonucunda yeni bir dizi oluşturur ve döner."
  },
  {
    id: "js-objects",
    category: "JavaScript",
    title: "Objeler",
    summary: "JavaScript nesneleri (Objects), anahtar-değer (key-value) çiftlerini saklayan yapılardır. Nesneler, karmaşık verileri ve bu veriler üzerinde işlem yapacak fonksiyonları (metotları) gruplamak için kullanılır. Bir nesnenin özelliklerine nokta notasyonu (.) veya köşeli parantez notasyonu ([]) kullanılarak erişilebilir. JavaScript nesne tabanlı (prototype-based) bir dildir.",
    points: [
      "Özellikler (Properties) verileri, Metotlar (Methods) ise işlevleri temsil eder.",
      "Objeler dinamiktir; oluşturulduktan sonra yeni özellikler eklenebilir veya silinebilir.",
      "Object literal süslü parantez '{}' kullanılarak kolayca oluşturulur."
    ],
    code: `const araba = {
    marka: "Opel",
    model: "Astra",
    yil: 2020,
    calistir: function() {
        return this.marka + " " + this.model + " çalıştırıldı.";
    }
};

console.log(araba.marka); // Opel
console.log(araba.calistir()); // Opel Astra çalıştırıldı.`,
    codeLanguage: "javascript",
    notes: "Bir nesne metodunda 'this' kelimesi, metodu çağıran nesnenin (yani objenin kendisinin) referansını gösterir."
  },
  {
    id: "js-dom",
    category: "JavaScript",
    title: "DOM Manipülasyonu",
    summary: "DOM (Document Object Model - Belge Nesne Modeli), tarayıcının bir web sayfasını yüklediğinde oluşturduğu mantıksal bir ağaç yapısıdır. JavaScript, DOM sayesinde HTML elementlerini seçebilir, içeriklerini ve niteliklerini (attribute) değiştirebilir, CSS stillerini güncelleyebilir veya yeni HTML elemanları oluşturup silebilir. Bu süreç DOM manipülasyonu olarak adlandırılır.",
    points: [
      "Eleman Seçimi: getElementById(), querySelector(), querySelectorAll()",
      "İçerik Değişimi: innerHTML, textContent, innerText",
      "Stil Değişimi: element.style.property veya classList metotları."
    ],
    code: `// Id'si 'baslik' olan elemanı seç ve rengini değiştir
const baslik = document.getElementById("baslik");
baslik.style.color = "blue";
baslik.textContent = "Yeni Başlık İçeriği";

// Yeni bir buton oluşturup sayfaya ekleme
const yeniBtn = document.createElement("button");
yeniBtn.innerText = "Tıkla";
document.body.appendChild(yeniBtn);`,
    codeLanguage: "javascript",
    notes: "Performans açısından DOM'a sık sık yazmak yerine 'DocumentFragment' kullanarak değişiklikleri toplu olarak eklemek daha sağlıklıdır."
  },
  {
    id: "js-events",
    category: "JavaScript",
    title: "Olaylar (Events)",
    summary: "Web sayfalarındaki kullanıcı etkileşimlerine (tıklama, klavyeden tuşa basma, sayfanın yüklenmesi, form gönderimi vb.) 'Olay' (Event) denir. JavaScript, bu olayları dinlemek ve olay gerçekleştiğinde belirli fonksiyonları çalıştırmak için olay dinleyiciler (Event Listeners) kullanır. En yaygın yöntem 'addEventListener()' metodunu kullanmaktır.",
    points: [
      "Yaygın Olaylar: click, submit, keyup, change, load, mouseover.",
      "addEventListener() yöntemi tek bir elemente birden fazla dinleyici eklemeye izin verir.",
      "Olay fonksiyonuna iletilen 'event' (e) objesi, olaya dair detaylı bilgileri barındırır."
    ],
    code: `const buton = document.querySelector("#myBtn");

buton.addEventListener("click", function(event) {
    alert("Butona tıklandı!");
    console.log("Tıklanan koordinat X: " + event.clientX);
});`,
    codeLanguage: "javascript",
    notes: "Form gönderiminde sayfanın yenilenmesini engellemek için olay fonksiyonunun başında 'event.preventDefault()' çağrılmalıdır."
  },
  {
    id: "js-json",
    category: "JavaScript",
    title: "JSON",
    summary: "JSON (JavaScript Object Notation), verileri depolamak ve platformlar arasında taşımak için kullanılan hafif, metin tabanlı bir veri değişim formatıdır. JavaScript nesne yazım formatına dayanır ancak tamamen bağımsızdır; hemen hemen tüm programlama dilleri tarafından desteklenir. JSON verisi yalnızca anahtar-değer çiftleri, diziler ve ilkel veri tiplerinden oluşabilir.",
    points: [
      "JSON.stringify(): Bir JavaScript nesnesini JSON formatında bir String'e dönüştürür.",
      "JSON.parse(): JSON formatındaki bir metni JavaScript nesnesine dönüştürür.",
      "Fonksiyonlar ve tanımsız değerler (undefined) JSON formatına dönüştürülemez."
    ],
    code: `const userObj = { name: "Can", age: 30 };

// Nesneyi String yapma (API'ye göndermek için)
const jsonStr = JSON.stringify(userObj);
console.log(jsonStr); // '{"name":"Can","age":30}'

// String'i nesne yapma (Gelen veriyi okumak için)
const parsedObj = JSON.parse(jsonStr);
console.log(parsedObj.name); // Can`,
    codeLanguage: "javascript",
    notes: "JSON formatında anahtar (key) isimleri her zaman çift tırnak (\"\") içinde yazılmak zorundadır, tek tırnak geçersizdir."
  },
  {
    id: "js-ajax",
    category: "JavaScript",
    title: "AJAX",
    summary: "AJAX (Asynchronous JavaScript and XML), web sayfalarının arka planda sunucuyla veri alışverişi yaparak sayfanın tamamını yenilemeden güncellenmesini sağlayan bir tekniktir. Eskiden 'XMLHttpRequest' nesnesi ile yapılan bu işlem, günümüzde modern JavaScript'in sunduğu Promise tabanlı 'Fetch API' veya popüler kütüphaneler (Axios, jQuery AJAX) ile gerçekleştirilir.",
    points: [
      "Asenkron çalışır; veri yüklenirken kullanıcı sayfayı kullanmaya devam edebilir.",
      "Sunucudan XML, JSON veya düz metin formatında veri alınabilir.",
      "Modern web uygulamalarında (SPA) temel veri iletişim köprüsünü oluşturur."
    ],
    code: `// Fetch API kullanarak asenkron veri çekme
fetch("https://api.github.com/users/octocat")
    .then(response => response.json()) // JSON'a dönüştür
    .then(data => {
        console.log("Kullanıcı Adı: " + data.name);
    })
    .catch(error => {
        console.error("Hata oluştu:", error);
    });`,
    codeLanguage: "javascript",
    notes: "Fetch API isteklerinde ağ hatası olmadığı sürece HTTP durum kodunun 404 veya 500 olması catch bloğuna düşmez; 'response.ok' kontrol edilmelidir."
  },
  {
    id: "js-es6",
    category: "JavaScript",
    title: "ES6 Özellikleri",
    summary: "ECMAScript 2015 (ES6), JavaScript diline gelmiş en büyük güncellemedir ve dili modern yazılıma uyumlu hale getirmiştir. Bu güncelleme ile let/const değişken tanımlamaları, Arrow Functions (Ok Fonksiyonları), Template Literals (Şablon Dizileri), Destructuring (Parçalama), Spread/Rest operatörleri, Classes (Sınıflar), Promises ve Modüller gibi dilin yapısını kökten değiştiren özellikler eklenmiştir.",
    points: [
      "Template Literals: Backtick (\`) kullanarak kolayca değişkenli string yazımı sağlar.",
      "Destructuring: Dizi veya nesnelerin içindeki verileri hızlıca değişkenlere atar.",
      "Promises: Asenkron işlemleri yönetmek için callback cehennemine alternatif sunar."
    ],
    code: `// Template Literal ve Destructuring Örneği
const kisi = { ad: "Ece", yas: 22 };
const { ad, yas } = kisi; // Destructuring

const mesaj = \`Merhaba, benim adım \${ad} ve ben \${yas} yaşındayım.\`;
console.log(mesaj);

// Spread Operatörü
const dizi1 = [1, 2];
const dizi2 = [...dizi1, 3, 4]; // [1, 2, 3, 4]`,
    codeLanguage: "javascript",
    notes: "ES6 özellikleri tarayıcı uyumluluğu için eski tarayıcılarda çalışmayabilir. Bu yüzden üretim ortamında kodlar 'Babel' gibi araçlarla ES5'e derlenir."
  },

  // ==========================================
  // BOOTSTRAP TOPICS (12 topics)
  // ==========================================
  {
    id: "bs-intro",
    category: "Bootstrap",
    title: "Bootstrap Giriş",
    summary: "Bootstrap, duyarlı (responsive) ve mobil öncelikli web siteleri geliştirmek için kullanılan dünyanın en popüler açık kaynak kodlu HTML, CSS ve JS kütüphanesidir. Hazır bileşenleri (buttons, navbars, cards vb.) ve güçlü grid sistemi sayesinde sıfırdan CSS yazma ihtiyacını azaltarak arayüz geliştirme sürecini son derece hızlandırır.",
    points: [
      "Mobil öncelikli (Mobile-First) tasarım felsefesine dayanır.",
      "Bootstrap 5 sürümünde artık jQuery bağımlılığı yoktur, saf JS ile çalışır.",
      "CDN bağlantıları veya npm paket yöneticisi ile projeye dahil edilebilir."
    ],
    code: `<!-- Bootstrap 5 CSS ve JS CDN Linkleri -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>`,
    codeLanguage: "html",
    notes: "Bootstrap bileşenlerinin dinamik olarak çalışması (modallar, dropdownlar) için sayfa sonuna 'bootstrap.bundle.min.js' dosyasının eklenmesi şarttır."
  },
  {
    id: "bs-grid",
    category: "Bootstrap",
    title: "Grid Sistemi",
    summary: "Bootstrap Grid (Izgara) sistemi, sayfayı yatayda 12 eşit sütuna bölen, flexbox tabanlı esnek bir yerleşim sistemidir. Ekran boyutlarına göre farklı genişliklerde kolonlar tanımlayarak tamamen responsive düzenler oluşturulmasını sağlar. '.row' (satır) sınıfı içerisine yerleştirilen '.col-*' (sütun) sınıflarıyla kontrol edilir.",
    points: [
      "Ekran boyutları breakpoints (kırılma noktaları) ile tanımlanır: xs, sm, md, lg, xl, xxl.",
      "Bir satırdaki kolonların toplam genişlik değeri 12'yi aşarsa alt satıra kayarlar.",
      "'.col-md-6' sınıfı, orta boy ve üzeri ekranlarda yan yana 2 eşit sütun oluşturur."
    ],
    code: `<div class="container">
  <div class="row">
    <!-- Orta ekranlarda 2 eşit sütun, mobilde alt alta -->
    <div class="col-12 col-md-6 bg-primary text-white p-3">Sütun 1</div>
    <div class="col-12 col-md-6 bg-success text-white p-3">Sütun 2</div>
  </div>
</div>`,
    codeLanguage: "html",
    notes: "Grid kolonlarının (.col) düzgün çalışabilmesi için her zaman bir satır (.row) sınıfının doğrudan çocukları (children) olması gerekir."
  },
  {
    id: "bs-container",
    category: "Bootstrap",
    title: "Container Yapısı",
    summary: "Container (Konteyner), Bootstrap'in en temel yerleşim bileşenidir ve grid sistemini sarmalamak için kullanılır. Sayfa içeriğini hizalamak, yanlardan boşluk bırakmak ve ekran genişliğine göre içeriği ortalamak amacıyla kullanılır. Bootstrap'te iki ana container türü vardır: sabit genişlikli '.container' ve tam genişlikli '.container-fluid'.",
    points: [
      ".container: Belirli kırılma noktalarında (breakpoints) genişliği sabitlenen ortalanmış bir alan sunar.",
      ".container-fluid: Her zaman ekran genişliğinin %100'ünü kaplar.",
      "Konteynerler iç içe yerleştirilmemelidir; doğrudan ana yapıyı sarmalamalıdır."
    ],
    code: `<!-- Sabit Genişlikli Konteyner -->
<div class="container">
  <h2>Sabit Genişlikli İçerik</h2>
</div>

<!-- Tam Genişlikli Konteyner -->
<div class="container-fluid bg-light">
  <h2>%100 Genişlikli İçerik</h2>
</div>`,
    codeLanguage: "html",
    notes: "Konteynerler, grid sütunlarının taşmasını engellemek için gerekli olan sol ve sağ padding (dolgu) değerlerini otomatik olarak yönetir."
  },
  {
    id: "bs-buttons",
    category: "Bootstrap",
    title: "Butonlar",
    summary: "Bootstrap, formlarda, diyaloglarda ve bağlantılarda kullanılmak üzere önceden tasarlanmış farklı renk ve boyutlarda buton sınıfları sunar. Temel olarak '.btn' sınıfı uygulandıktan sonra renklendirme için '.btn-primary', '.btn-success', '.btn-danger' gibi sınıflar eklenir. Ayrıca sadece kenarlığı olan 'outline' butonlar da mevcuttur.",
    points: [
      "Temel Buton: .btn sınıfı mutlaka yazılmalıdır.",
      "Renk Seçenekleri: primary, secondary, success, danger, warning, info, light, dark.",
      "Boyutlar: Büyük butonlar için '.btn-lg', küçük butonlar için '.btn-sm' kullanılır."
    ],
    code: `<!-- Klasik Butonlar -->
<button type="button" class="btn btn-primary">Ana Buton</button>
<button type="button" class="btn btn-success">Onay Butonu</button>

<!-- İçi Boş (Outline) Buton -->
<button type="button" class="btn btn-outline-danger">Sil Butonu</button>`,
    codeLanguage: "html",
    notes: "A etiketlerine (linklere) de '.btn' ve renk sınıfları atanarak görsel olarak butona dönüştürülmeleri sağlanabilir."
  },
  {
    id: "bs-cards",
    category: "Bootstrap",
    title: "Kartlar",
    summary: "Kartlar (Cards), resimler, başlıklar, metinler ve butonlar gibi farklı içerik türlerini düzenli tek bir kutu içinde sunmayı sağlayan esnek ve modern konteyner bileşenleridir. '.card' sınıfı ile oluşturulur ve kendi içinde '.card-header', '.card-body', '.card-footer' gibi alt bölümlere ayrılır.",
    points: [
      "card-title ve card-text sınıfları kart içeriğinin hiyerarşisini belirler.",
      "card-img-top sınıfı, kartın en üstüne yerleştirilen resimlerin düzgün köşeli olmasını sağlar.",
      "Arka plan renk sınıflarıyla (bg-dark, text-white vb.) kart tasarımları özelleştirilebilir."
    ],
    code: `<div class="card" style="width: 18rem;">
  <img src="gorsel.jpg" class="card-img-top" alt="Görsel">
  <div class="card-body">
    <h5 class="card-title">Kart Başlığı</h5>
    <p class="card-text">Kartın açıklama metni buraya yazılır.</p>
    <a href="#" class="btn btn-primary">Git</a>
  </div>
</div>`,
    codeLanguage: "html",
    notes: "Kartların genişliğini sınırlandırmak için stil niteliğinde 'width' atayabilir veya onları responsive bir grid sütunu (.col) içine yerleştirebilirsiniz."
  },
  {
    id: "bs-navbar",
    category: "Bootstrap",
    title: "Navbar",
    summary: "Navbar, web sitelerinin üst kısmında yer alan, responsive navigasyon başlıkları oluşturan karmaşık ama kullanışlı bir bileşendir. Büyük ekranlarda yatay olarak açılırken, mobil ekranlarda otomatik olarak hamburger menü ikonuna dönüşerek dikey olarak katlanır. '.navbar' sınıfı ve tema sınıflarıyla oluşturulur.",
    points: [
      "navbar-expand-lg sınıfı, navigasyonun hangi kırılma noktasında yatay düzenine geçeceğini belirler.",
      "Menünün mobilde açılıp kapanması için 'data-bs-toggle=\"collapse\"' ve hedef id belirtilmelidir.",
      "Aydınlık veya karanlık temalar 'navbar-light bg-light' ya da 'navbar-dark bg-dark' ile ayarlanır."
    ],
    code: `<nav class="navbar navbar-expand-lg navbar-dark bg-dark">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Logo</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#myNav">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="myNav">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item"><a class="nav-link active" href="#">Ana Sayfa</a></li>
      </ul>
    </div>
  </div>
</nav>`,
    codeLanguage: "html",
    notes: "Navbar içindeki hamburger menünün mobilde düzgün açılması için Bootstrap JS kütüphanesinin sayfada yüklü olması zorunludur."
  },
  {
    id: "bs-forms",
    category: "Bootstrap",
    title: "Formlar",
    summary: "Bootstrap form bileşenleri, input, select, textarea gibi form elemanlarına modern stiller, odaklanma efektleri ve responsive yapı kazandırır. Temel input elemanlarına '.form-control' sınıfı verilirken, checkbox ve radio elemanları için '.form-check-input' sınıfı kullanılır. Form gruplaması için ise genellikle boşluk sağlayan alt elemanlar oluşturulur.",
    points: [
      ".form-control sınıfı, girdileri blok düzeyinde yapar (%100 genişlik) ve şık geçişler ekler.",
      ".form-label sınıfı, inputların üzerindeki etiketlerin boşluklarını ayarlar.",
      ".form-select sınıfı, dropdown (seçim) listelerine özel tarayıcı dışı şık stiller kazandırır."
    ],
    code: `<div class="mb-3">
  <label for="emailInput" class="form-label">E-posta Adresi</label>
  <input type="email" class="form-control" id="emailInput" placeholder="ad@ornek.com">
</div>
<div class="mb-3">
  <label for="selectCity" class="form-label">Şehir</label>
  <select class="form-select" id="selectCity">
    <option selected>Seçiniz...</option>
    <option value="1">İstanbul</option>
  </select>
</div>`,
    codeLanguage: "html",
    notes: "Bootstrap 5 ile gelen form doğrulama (validation) sınıfları (was-validated, is-valid, is-invalid) form girdilerinin doğruluğunu kullanıcıya görsel olarak bildirir."
  },
  {
    id: "bs-tables",
    category: "Bootstrap",
    title: "Tablolar",
    summary: "Tablolar, verileri satır ve sütun düzeninde göstermek için kullanılan HTML yapısına Bootstrap stilleri giydirilmesini sağlar. '.table' temel sınıfı kullanıldıktan sonra, çizgili satırlar için '.table-striped', kenarlıklar için '.table-bordered', üzerine gelindiğinde vurgulama için '.table-hover' gibi sınıflar eklenerek özelleştirilir.",
    points: [
      ".table-dark sınıfı, tabloyu tamamen koyu temaya büründürür.",
      ".table-responsive sınıfı, tabloyu saran bir div'e verildiğinde dar ekranlarda yatay kaydırma çubuğu ekler.",
      "Tablo satırları (.table-success, .table-danger) durum renkleriyle renklendirilebilir."
    ],
    code: `<div class="table-responsive">
  <table class="table table-striped table-hover">
    <thead>
      <tr><th>Ad</th><th>Soyad</th></tr>
    </thead>
    <tbody>
      <tr><td>Ali</td><td>Yılmaz</td></tr>
      <tr class="table-warning"><td>Ece</td><td>Kaya (Beklemede)</td></tr>
    </tbody>
  </table>
</div>`,
    codeLanguage: "html",
    notes: "Mobil cihazlarda geniş tabloların ekran dışına taşarak tasarımı bozmasını önlemek için tabloyu mutlaka '.table-responsive' sınıfına sahip bir dış etiket içine alın."
  },
  {
    id: "bs-modal",
    category: "Bootstrap",
    title: "Modal",
    summary: "Modal (Diyalog Penceresi), sayfayı değiştirmeden, ekranın üstünde beliren etkileşimli pop-up pencerelerdir. Kullanıcıdan onay almak, form doldurmak veya uyarı göstermek için kullanılır. Modal yapısı '.modal', '.modal-dialog', '.modal-content', '.modal-header', '.modal-body' ve '.modal-footer' katmanlarından oluşur.",
    points: [
      "Açma işlemi için bir butona 'data-bs-toggle=\"modal\"' ve 'data-bs-target=\"#modalId\"' eklenir.",
      "Kapatma işlemi için modal içindeki butonlara 'data-bs-dismiss=\"modal\"' eklenir.",
      "Ekran boyutuna göre '.modal-sm', '.modal-lg', '.modal-xl' ile boyutlandırılabilir."
    ],
    code: `<!-- Modalı Tetikleyen Buton -->
<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#confirmModal">Modalı Aç</button>

<!-- Modal Yapısı -->
<div class="modal fade" id="confirmModal" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Onay İstiyor</h5>
        <button class="btn-close" data-bs-dismiss="modal"></button>
      </div>
      <div class="modal-body"><p>Kaydetmek istediğinize emin misiniz?</p></div>
      <div class="modal-footer">
        <button class="btn btn-secondary" data-bs-dismiss="modal">Kapat</button>
      </div>
    </div>
  </div>
</div>`,
    codeLanguage: "html",
    notes: "Modalın sayfa açılışında arka planı karartan katmanına 'backdrop' denir. '.fade' sınıfı modalın yumuşak bir animasyonla açılmasını sağlar."
  },
  {
    id: "bs-carousel",
    category: "Bootstrap",
    title: "Carousel",
    summary: "Carousel (Atlıkarınca), resimler veya metin blokları arasında geçiş yapmayı sağlayan responsive bir slayt gösterisi bileşenidir. Kullanıcılar sağ-sol ok butonları veya alt gösterge noktaları aracılığıyla slaytlar arasında gezinebilir. Otomatik geçiş yapma özelliğine de sahiptir.",
    points: [
      ".carousel-item sınıfları slaytları temsil eder ve aktif olan slayta '.active' sınıfı eklenmelidir.",
      "Slayt geçiş efektini kaydırma yerine solma yapmak için '.carousel-fade' sınıfı kullanılır.",
      "Veri niteliği 'data-bs-ride=\"carousel\"' slaytın otomatik oynamaya başlamasını sağlar."
    ],
    code: `<div id="slideDemo" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active"><img src="img1.jpg" class="d-block w-100" alt="1"></div>
    <div class="carousel-item"><img src="img2.jpg" class="d-block w-100" alt="2"></div>
  </div>
  <button class="carousel-control-prev" data-bs-target="#slideDemo" data-bs-slide="prev">
    <span class="carousel-control-prev-icon"></span>
  </button>
  <button class="carousel-control-next" data-bs-target="#slideDemo" data-bs-slide="next">
    <span class="carousel-control-next-icon"></span>
  </button>
</div>`,
    codeLanguage: "html",
    notes: "Carousel içindeki görsellerin bozulmadan düzgün durması için 'd-block w-100' (display block, width %100) yardımcı sınıfları eklenmelidir."
  },
  {
    id: "bs-utilities",
    category: "Bootstrap",
    title: "Utilities",
    summary: "Bootstrap Utilities (Yardımcı Sınıflar), sıfırdan CSS yazmadan hızlıca yerleşim, boşluklar, renkler, hizalamalar ve görünürlük ayarları yapmayı sağlayan tek görevli sınıflardır. Margins (Dış boşluklar), Paddings (İç boşluklar), Borders (Kenarlıklar), Flexbox araçları ve Text (Metin) biçimlendirme sınıfları buna dahildir.",
    points: [
      "Boşluklar: m-* (margin), p-* (padding). t (top), b (bottom), s (start/left), e (end/right), x (horizontal), y (vertical).",
      "Renkler: text-primary, bg-light, border-danger vb.",
      "Görüntüleme: d-none (gizle), d-flex (flexbox yap), d-block (blok yap)."
    ],
    code: `<!-- 3 birim alt dış boşluk (mb-3), 4 birim iç dolgu (p-4), koyu arka plan ve beyaz metin -->
<div class="mb-3 p-4 bg-dark text-white rounded">
  <p class="text-center fw-bold">Ortalanmış ve Kalın Metin</p>
</div>`,
    codeLanguage: "html",
    notes: "Boşluk sınıflarında kullanılan sayılar (0-5) piksel cinsinden değil, kök font boyutunun (rem) katlarıdır (örn: 3 = 1rem = 16px)."
  },
  {
    id: "bs-responsive",
    category: "Bootstrap",
    title: "Responsive Tasarım",
    summary: "Responsive (Duyarlı) tasarım, bir web sayfasının cep telefonu, tablet, dizüstü ve geniş ekran monitörler gibi farklı cihaz boyutlarında en uygun düzende görünmesini sağlama tekniğidir. Bootstrap bu yapıyı CSS Media Queries kullanan yerleşik kırılma noktaları (breakpoints) ve mobil öncelikli sınıflar ile yönetir.",
    points: [
      "Kırılma Noktaları: sm (>=576px), md (>=768px), lg (>=992px), xl (>=1200px).",
      "Sınıflar mobil boyuttan başlar ve ek bir boyut tanımlanmadıkça büyük ekranlara doğru miras kalır.",
      "Metin boyutları, boşluklar ve sütun genişlikleri cihaza göre özelleştirilebilir."
    ],
    code: `<!-- Mobilde küçük (fs-6), tablet ve üstünde büyük (fs-2) yazı boyutu -->
<h1 class="fs-6 fs-md-2">Duyarlı Başlık</h1>

<!-- Mobilde gizli, büyük ekranlarda görünür blok -->
<div class="d-none d-lg-block">
  Sadece Bilgisayarlarda Görünür Alan
</div>`,
    codeLanguage: "html",
    notes: "Responsive tasarımın mobil cihazlarda düzgün ölçeklenmesi için HTML head etiketleri arasına '<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">' eklenmesi zorunludur."
  },

  // ==========================================
  // JQUERY TOPICS (10 topics)
  // ==========================================
  {
    id: "jq-intro",
    category: "jQuery",
    title: "jQuery Giriş",
    summary: "jQuery, 'Daha az kod yaz, daha çok iş yap' (Write less, do more) felsefesiyle geliştirilmiş hızlı, küçük ve zengin özelliklere sahip bir JavaScript kütüphanesidir. HTML DOM gezintisi ve manipülasyonu, olay yönetimi, animasyonlar ve AJAX işlemlerini tarayıcı uyumluluk sorunlarını arka planda çözerek çok daha kolay hale getirir.",
    points: [
      "jQuery, tarayıcılar arasındaki JS uyumluluk farklılıklarını standartlaştırır.",
      "Sözdizimi temel olarak element seçme ve seçilen element üzerinde işlem yapma üzerine kuruludur.",
      "Tüm jQuery kodları '$()' veya 'jQuery()' kısaltmasıyla başlar."
    ],
    code: `<!-- CDN Üzerinden jQuery Ekleme -->
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>

<script>
// Belgenin tamamen yüklenmesini bekleme (Ready)
$(document).ready(function() {
    console.log("jQuery Hazır!");
});
</script>`,
    codeLanguage: "html",
    notes: "Sayfadaki DOM elemanları yüklenmeden önce jQuery kodlarının çalışıp hata vermemesi için kodlar her zaman '$(document).ready()' bloğu içine yazılır."
  },
  {
    id: "jq-selectors",
    category: "jQuery",
    title: "Selectors (Seçiciler)",
    summary: "jQuery Seçicileri, HTML elementlerini CSS seçicilerine benzer bir yapı kullanarak kolayca seçmemizi sağlar. Etiket adı, Id, Class niteliği, attribute değerleri veya hiyerarşik konumlara göre seçimler yapılabilir. Seçim yapıldıktan sonra dönen jQuery objesi üzerinde zincirleme metotlar çalıştırılabilir.",
    points: [
      "Id Seçici: $('#myId') - Belirtilen ID'ye sahip tek bir elementi seçer.",
      "Class Seçici: $('.myClass') - Belirtilen sınıfa sahip tüm elementleri seçer.",
      "Etiket Seçici: $('p') - Sayfadaki tüm paragraf elementlerini seçer."
    ],
    code: `$(document).ready(function() {
    // Id'si 'btn' olan butonu seç ve gizle
    $("#btn").hide();

    // Sınıfı 'aktif' olan paragrafların arka planını sarı yap
    $("p.aktif").css("background-color", "yellow");

    // Tüm liste elemanlarının ilkini seç
    $("li:first").css("font-weight", "bold");
});`,
    codeLanguage: "javascript",
    notes: "jQuery seçicileri her zaman bir dizi/liste benzeri nesne döndürür. Eşleşen eleman olmasa bile hata fırlatmaz, boş bir jQuery koleksiyonu döner."
  },
  {
    id: "jq-events",
    category: "jQuery",
    title: "Events (Olaylar)",
    summary: "jQuery, DOM olaylarını dinlemek ve yönetmek için oldukça basit metotlar sunar. Vanilla JS'teki 'addEventListener' yerine, olay adında doğrudan metotlar (click, dblclick, mouseenter, mouseleave, keypress, submit vb.) kullanılır. Ayrıca dinamik olarak sonradan eklenen elemanlar için 'on()' metodu tercih edilir.",
    points: [
      "Kısa Olay Metotları: $('#btn').click(function() { ... })",
      "Dinamik Olay Yönetimi: $(document).on('click', '.btn-sil', function() { ... })",
      "Yaygın Form Olayları: change, focus, blur, submit."
    ],
    code: `$(document).ready(function() {
    // Tıklama Olayı
    $("#box").click(function() {
        $(this).css("background-color", "red");
    });

    // Mouse kutunun üzerine geldiğinde ve ayrıldığında
    $("#box").hover(
        function() { $(this).text("Üzerimde!"); },
        function() { $(this).text("Gitti!"); }
    );
});`,
    codeLanguage: "javascript",
    notes: "Bir olay fonksiyonunun içinde kullanılan '$(this)', o an olayı tetikleyen HTML elementini işaret eden jQuery nesnesini temsil eder."
  },
  {
    id: "jq-effects",
    category: "jQuery",
    title: "Effects (Efektler)",
    summary: "jQuery, HTML elemanlarını gizlemek, göstermek ve geçişli animasyonlar eklemek için kullanıma hazır yerleşik efekt metotları sunar. Bu efektler sayfa içi etkileşimi artırır. Efektlerin hız parametreleri ('slow', 'fast' veya milisaniye türünden) ayarlanabilir ve efekt bittiğinde çalışacak callback fonksiyonları tanımlanabilir.",
    points: [
      "Gizle/Göster: hide(), show(), toggle()",
      "Solma Efektleri: fadeIn(), fadeOut(), fadeToggle(), fadeTo()",
      "Aşağı/Yukarı Açılma: slideDown(), slideUp(), slideToggle()"
    ],
    code: `$(document).ready(function() {
    // Butona tıklandığında kutuyu yavaşça solup gizle
    $("#btnHide").click(function() {
        $("#box").fadeOut("slow");
    });

    // Menüyü aşağı-yukarı kaydırarak aç/kapat
    $("#menuHeader").click(function() {
        $("#menuContent").slideToggle(400);
    });
});`,
    codeLanguage: "javascript",
    notes: "jQuery efektleri varsayılan olarak CSS display (block/none) özelliğini değiştirerek çalışır. slideUp/slideDown ise yükseklik değerini animasyonla sıfırlar."
  },
  {
    id: "jq-animations",
    category: "jQuery",
    title: "Animations (Animasyonlar)",
    summary: "jQuery, '.animate()' metodu sayesinde CSS özelliklerini kademeli olarak değiştirerek özel animasyonlar oluşturulmasına olanak tanır. Animasyon süresince sayısal değer alan hemen hemen tüm CSS özellikleri (width, height, margin, padding, left, opacity vb.) değiştirilebilir. Renk animasyonları için ek eklentiler gereklidir.",
    points: [
      "Sözdizimi: $(secici).animate({css_ozellikleri}, sure, callback)",
      "Aynı eleman üzerinde ardışık çağrılan animasyonlar bir sıraya (queue) alınır ve sırayla çalışır.",
      "Göreceli değerler kullanılabilir (örn: left: '+=50px')."
    ],
    code: `$(document).ready(function() {
    $("#startAnim").click(function() {
        $("#box").animate({
            left: '250px',
            opacity: '0.5',
            height: '150px',
            width: '150px'
        }, 1500, function() {
            // Animasyon bittiğinde çalışacak kod
            console.log("Animasyon tamamlandı!");
        });
    });
});`,
    codeLanguage: "javascript",
    notes: "CSS özellikleri yazılırken camelCase notasyonu kullanılmalıdır (örn: background-color yerine backgroundColor, margin-left yerine marginLeft)."
  },
  {
    id: "jq-dom",
    category: "jQuery",
    title: "DOM Manipülasyonu",
    summary: "jQuery, HTML elemanlarının içeriklerini, niteliklerini (attribute) ve CSS sınıflarını okumayı ve değiştirmeyi son derece kolaylaştırır. Ayrıca yeni HTML öğeleri oluşturup bunları mevcut öğelerin içine, öncesine veya sonrasına dinamik olarak yerleştirmek için de gelişmiş metotlara sahiptir.",
    points: [
      "Metin ve HTML Değişimi: text(), html(), val() (form girdileri için).",
      "Özellik/Nitelik Yönetimi: attr(), removeAttr(), prop()",
      "Eleman Ekleme: append() (içine-sona), prepend() (içine-başa), after() (dışına-sonrasına), before() (dışına-öncesine)."
    ],
    code: `$(document).ready(function() {
    // Input değerini okuma ve paragrafı güncelleme
    let userVal = $("#nameInput").val();
    $("#resultText").text("Hoş geldin " + userVal);

    // Listeye yeni eleman ekleme
    $("#myList").append("<li>Yeni Eleman</li>");

    // Sınıf ekleme/çıkarma
    $("#alertBox").addClass("bg-danger text-white");
});`,
    codeLanguage: "javascript",
    notes: "text() metodu HTML etiketlerini düz metin olarak yazarken, html() metodu etiketleri tarayıcıya HTML olarak yorumlatır."
  },
  {
    id: "jq-traversing",
    category: "jQuery",
    title: "Traversing (DOM Gezintisi)",
    summary: "DOM Gezintisi (Traversing), seçilen bir HTML elementinden yola çıkarak onun üst öğelerine (parents), alt öğelerine (children) veya kardeş öğelerine (siblings) erişme işlemidir. jQuery, DOM ağacında yukarı, aşağı ve yanlamasına hareket etmeyi sağlayan zengin bir metot seti sunar.",
    points: [
      "Yukarı Doğru (Ebeveynler): parent(), parents(), closest()",
      "Aşağı Doğru (Çocuklar): children(), find() (tüm alt soyda arar)",
      "Yanlamasına (Kardeşler): siblings(), next(), prev()"
    ],
    code: `$(document).ready(function() {
    // span elemanının doğrudan üst ebeveyninin rengini değiştir
    $("span").parent().css("border", "2px solid red");

    // div içindeki tüm 'highlight' sınıfına sahip alt elemanları bul
    $("div").find(".highlight").css("font-weight", "bold");

    // Aktif elemandan bir sonraki kardeşi gizle
    $(".active").next().hide();
});`,
    codeLanguage: "javascript",
    notes: "closest() metodu, eşleşen en yakın üst öğeyi arayarak yukarı doğru gider ve kendisinden başlayarak ilk eşleşeni döndürür."
  },
  {
    id: "jq-ajax",
    category: "jQuery",
    title: "AJAX",
    summary: "jQuery, sunucudan asenkron veri yükleme işlemlerini tek satırlık kodlarla halledebilecek pratik AJAX metotları sunar. Düz metin, HTML, XML veya JSON verileri çekilebilir. En temel ve esnek olan '$.ajax()' metodunun yanı sıra, daha hızlı kullanım sunan '$.get()', '$.post()' ve bir div içine doğrudan sayfa yükleyen '.load()' metotları mevcuttur.",
    points: [
      "$.ajax(): Ayrıntılı konfigürasyon (url, method, data, dataType, success, error) sunar.",
      "$.get() / $.post(): GET ve POST isteklerini kısayoldan yapmayı sağlar.",
      "$(secici).load(url): Sunucudan gelen HTML kodunu seçilen elementin içine doğrudan yazar."
    ],
    code: `$(document).ready(function() {
    // Basit GET isteği ile JSON çekme
    $.get("https://jsonplaceholder.typicode.com/users/1", function(data) {
        $("#userName").text(data.name);
    });

    // Detaylı AJAX Yapısı
    $.ajax({
        url: "api/kaydet.php",
        type: "POST",
        data: { ad: "Ahmet", yas: 30 },
        success: function(response) {
            alert("Kaydedildi: " + response);
        },
        error: function(xhr, status, error) {
            console.error("Hata: " + error);
        }
    });
});`,
    codeLanguage: "javascript",
    notes: "jQuery AJAX istekleri sunucu tarafında CORS (Cross-Origin Resource Sharing) kurallarına tabidir; farklı domain isteklerinde sunucu izni gereklidir."
  },
  {
    id: "jq-callbacks",
    category: "jQuery",
    title: "Callbacks (Geri Çağırma Fonksiyonları)",
    summary: "JavaScript asenkron çalışan bir dildir, yani bir kod satırının tamamlanmasını beklemeden altındaki satıra geçebilir. Bu durum, animasyonlar veya AJAX istekleri gibi zaman alan işlemler sürerken sonraki kodların erken çalışıp hatalara yol açmasına neden olabilir. Callbacks, mevcut işlemin %100 bittiğinden emin olunduktan sonra çalıştırılacak fonksiyonlardır.",
    points: [
      "Efektlerin ve animasyonların son parametresi genellikle callback fonksiyonudur.",
      "Callback kullanılmazsa, animasyon bitmeden sonraki kod satırı anında çalıştırılır.",
      "AJAX isteklerindeki 'success' parametresi de bir callback fonksiyonudur."
    ],
    code: `$(document).ready(function() {
    // Callback KULLANARAK (Doğru yöntem)
    $("#btnHide").click(function() {
        $("#box").hide("slow", function() {
            // Sadece kutu tamamen gizlendikten sonra bu uyarı çıkar
            alert("Kutu artık tamamen gizlendi!");
        });
    });
});`,
    codeLanguage: "javascript",
    notes: "Callback fonksiyonları içi içe çok fazla yazıldığında kod okunabilirliğini zorlaştıran 'Callback Hell' (Callback Cehennemi) durumuna yol açabilir."
  },
  {
    id: "jq-chaining",
    category: "jQuery",
    title: "Chaining (Metot Zincirleme)",
    summary: "Zincirleme (Chaining), aynı jQuery nesnesi üzerinde birden fazla metodu tek bir kod satırında ardı ardına çağırma tekniğidir. Tarayıcının aynı elementi tekrar tekrar arayıp bulma zahmetini ortadan kaldırarak hem kod yazımını kısaltır hem de uygulama performansını artırır.",
    points: [
      "Metotlar yan yana nokta '.' ile birleştirilir.",
      "Zincirleme esnasında işlemler soldan sağa doğru sırayla gerçekleştirilir.",
      "Okunabilirliği artırmak için zincirleme yapılan metotlar alt alta yazılabilir."
    ],
    code: `$(document).ready(function() {
    // Id'si box olan elemanı seç, rengini kırmızı yap, 
    // yukarı kaydırarak kapat, ardından aşağı kaydırarak aç.
    $("#box")
        .css("color", "red")
        .slideUp(1000)
        .slideDown(1000);
});`,
    codeLanguage: "javascript",
    notes: "Zincirde yer alan metotların hepsi geriye yine bir jQuery nesnesi döndürmelidir. Değer okuyan metotlar (örn: text(), val()) zinciri sonlandırır."
  },

  // ==========================================
  // XML TOPICS (10 topics)
  // ==========================================
  {
    id: "xml-intro",
    category: "XML",
    title: "XML Giriş",
    summary: "XML (eXtensible Markup Language - Genişletilebilir İşaretleme Dili), verileri yapılandırmak, depolamak ve farklı sistemler arasında taşımak amacıyla tasarlanmış, insan ve makine tarafından kolayca okunabilen bir işaretleme dilidir. HTML gibi etiketler kullanır ancak HTML'den farkı, önceden tanımlanmış hazır etiketleri olmamasıdır; etiketler geliştirici tarafından serbestçe tanımlanır.",
    points: [
      "XML veriyi taşımak ve depolamak için tasarlanmıştır; veriyi görselleştirmek HTML'in görevidir.",
      "Donanım ve yazılımdan bağımsızdır, farklı sistemlerin entegrasyonunda standart bir köprüdür.",
      "Kendi etiketlerinizi (custom tags) tanımlamanıza olanak tanıdığı için 'genişletilebilir' denmektedir."
    ],
    code: `<?xml version="1.0" encoding="UTF-8"?>
<!-- Basit bir XML Belgesi -->
<kitaplar>
  <kitap id="1">
    <baslik>Nutuk</baslik>
    <yazar>Mustafa Kemal Atatürk</yazar>
    <fiyat>45.00</fiyat>
  </kitap>
</kitaplar>`,
    codeLanguage: "xml",
    notes: "XML belgelerinin ilk satırında her zaman karakter kodlamasını ve versiyonunu belirten '<?xml ... ?>' bildirim satırı (prolog) yer almalıdır."
  },
  {
    id: "xml-structure",
    category: "XML",
    title: "XML Yapısı",
    summary: "Bir XML belgesi, hiyerarşik ve mantıksal kurallarla örülmüş sıkı bir ağaç yapısına sahiptir. XML kuralları HTML'e göre çok daha katıdır ve hata affetmez. XML yapısında mutlaka tek bir kök (root) element bulunmalı ve tüm alt elementler bu kök elementin altında hiyerarşik olarak açılıp kapanmalıdır.",
    points: [
      "XML kuralları harf duyarlıdır (Case-Sensitive). <Yazar> ile <yazar> farklı etiketlerdir.",
      "Tüm etiketlerin kapatılması zorunludur. Boş etiketler self-closing (<bos/>) yapılabilir.",
      "Etiketlerin açılış ve kapanış sıraları iç içe düzgün olmalıdır (Proper Nesting)."
    ],
    code: `<!-- DOĞRU YAPILANDIRILMIŞ XML -->
<kutuphane> <!-- Tek Kök Element -->
  <kategori isim="Roman">
    <kitap>Sefiller</kitap> <!-- Düzgün İç İçe Yerleşim -->
  </kategori>
</kutuphane>

<!-- HATALI YAPILANDIRILMIŞ XML -->
<!-- <kitap><b>Sefiller</kitap></b> (Hatalı nesting) -->`,
    codeLanguage: "xml",
    notes: "Yapısal kurallara tamamen uyan bir XML belgesine 'Well-Formed' (İyi Yapılandırılmış) XML belgesi denir."
  },
  {
    id: "xml-elements",
    category: "XML",
    title: "Elementler",
    summary: "XML Elementleri (Öğeleri), bir açılış etiketiyle başlayıp kapanış etiketiyle biten ve arasındaki veriyi sarmalayan XML'in temel yapı taşlarıdır. Elementler kendi içlerinde metin, öznitelikler (attributes), başka alt elementler veya bunların karışımını barındırabilirler.",
    points: [
      "Element isimleri harf veya alt çizgi (_) ile başlamalıdır; sayı veya özel karakterle başlayamaz.",
      "İsimler 'xml' kelimesiyle başlayamaz ve boşluk içeremez.",
      "Hiyerarşide üstteki elemente Ebeveyn (Parent), içindekilere Çocuk (Child), yan yana olanlara Kardeş (Sibling) denir."
    ],
    code: `<ogrenci> <!-- Ebeveyn Element -->
  <ad>Deniz</ad> <!-- Çocuk Element -->
  <soyad>Yılmaz</soyad> <!-- Kardeş Element -->
  <notlar>
    <vize>85</vize>
    <final>90</final>
  </notlar>
</ogrenci>`,
    codeLanguage: "xml",
    notes: "XML element isimlerinde Türkçe karakter kullanılabilse de sistemler arası uyumluluk için İngilizce karakter tercih edilmesi önerilir."
  },
  {
    id: "xml-attributes",
    category: "XML",
    title: "Attribute Kullanımı",
    summary: "Öznitelikler (Attributes), XML elementleri hakkında ek bilgi (meta veri) sağlamak için kullanılan yapılardır. Açılış etiketinin içine yazılırlar ve 'isim=\"değer\"' biçimindedirler. Bir elemente öznitelik olarak eklenen bir veri, alt element olarak da tanımlanabilir; hangisinin seçileceği tasarım tercihine bağlıdır.",
    points: [
      "Öznitelik değerleri mutlaka çift tırnak (\"\") veya tek tırnak ('') içine yazılmalıdır.",
      "Bir element aynı isimde birden fazla öznitelik barındıramaz.",
      "Genellikle benzersiz kimlikler (ID), durumlar veya meta veriler için öznitelikler tercih edilir."
    ],
    code: `<!-- Öznitelik Kullanımı -->
<dosya format="pdf" boyut="2MB">
  <ad>rapor_2026</ad>
</dosya>

<!-- Alt Element Olarak Kullanımı (Aynı veri) -->
<dosya>
  <ad>rapor_2026</ad>
  <format>pdf</format>
  <boyut>2MB</boyut>
</dosya>`,
    codeLanguage: "xml",
    notes: "Öznitelikler kolayca genişletilemediği ve ağaç yapısı kuramadığı için ana içerik verilerinin alt element olarak tasarlanması daha doğrudur."
  },
  {
    id: "xml-tree",
    category: "XML",
    title: "XML Tree (Ağaç Yapısı)",
    summary: "XML belgeleri hiyerarşik bir ağaç yapısı oluşturur. Bu ağaç en tepede bir kök (root) element ile başlar ve dallanarak yaprak (leaf) elementlere kadar uzanır. Tüm elementler ağacın birer düğümünü (node) temsil eder. Bu hiyerarşik model, programların XML belgesi üzerinde kolayca arama yapmasını ve gezinmesini sağlar.",
    points: [
      "Kök element ağacın başlangıcıdır ve belgede sadece bir adet bulunabilir.",
      "Ağaç yapısı, veriler arasındaki ebeveyn-çocuk ilişkilerini net bir şekilde gösterir.",
      "DOM tarayıcıları bu ağacı hafızaya yükleyerek düğümler üzerinde işlem yapar."
    ],
    code: `<!-- XML Ağaç Modeli Şeması -->
<sirket>                  <!-- Kök (Root) -->
  <departman ad="Ar-Ge">  <!-- Dal (Branch) -->
    <calisan>             <!-- Alt Dal (Child) -->
      <ad>Ayşe</ad>       <!-- Yaprak (Leaf) -->
      <maas>60000</maas>  <!-- Yaprak (Leaf) -->
    </calisan>
  </departman>
</sirket>`,
    codeLanguage: "xml",
    notes: "Ağaç yapısındaki en uç noktalarda yer alan ve içinde alt element barındırmayan düğümlere yaprak (leaf node) denir."
  },
  {
    id: "xml-parser",
    category: "XML",
    title: "XML Parser (Ayrıştırıcı)",
    summary: "XML belgeleri düz metin dosyalarıdır, ancak programların bu verileri anlamlandırıp kullanabilmesi için 'XML Parser' (Ayrıştırıcı) adı verilen yazılım modüllerine ihtiyaç duyulur. Bir XML Parser, belgeyi okur, sözdizimi kurallarını (well-formed) kontrol eder ve verileri kod içinde işlenebilecek bir nesne modeline (DOM) dönüştürür.",
    points: [
      "Tarayıcılarda yerleşik 'DOMParser' nesnesi bulunur.",
      "Ayrıştırma sırasında sözdizimi hatasıyla karşılaşılırsa parser işlemi durdurur ve hata verir.",
      "AJAX ile sunucudan gelen XML verilerini JavaScript nesnelerine dönüştürmede kritik rol oynar."
    ],
    code: `// XML Metnini DOMParser ile Ayrıştırma
const xmlMetni = \`
<kitap>
  <baslik>Vadideki Zambak</baslik>
</kitap>\`;

const parser = new DOMParser();
const xmlDoc = parser.parseFromString(xmlMetni, "text/xml");

const baslik = xmlDoc.getElementsByTagName("baslik")[0].childNodes[0].nodeValue;
console.log(baslik); // Vadideki Zambak`,
    codeLanguage: "javascript",
    notes: "Ayrıştırma hatalarını yakalamak için dönen belgede 'parsererror' etiketinin bulunup bulunmadığı kontrol edilmelidir."
  },
  {
    id: "xml-dom",
    category: "XML",
    title: "XML DOM",
    summary: "XML DOM (Document Object Model), XML belgelerine erişmek ve onları manipüle etmek için tanımlanmış standart bir programlama arayüzüdür (API). XML belgesini düğümlerden (nodes) oluşan nesne tabanlı bir ağaç yapısı olarak sunar. JavaScript, XML DOM metotlarını (getElementsByTagName, attributes vb.) kullanarak XML verilerini dinamik olarak okuyabilir, güncelleyebilir veya silebilir.",
    points: [
      "Belgedeki her şey bir düğümdür (Element düğümü, text düğümü, attribute düğümü vb.).",
      "HTML DOM ile benzer metotları kullanır ancak bazı tarayıcı özellikleri (örn. innerText) XML DOM'da standart değildir.",
      "Düğümler arası geçişlerde 'parentNode', 'childNodes', 'firstChild' gibi özellikler kullanılır."
    ],
    code: `// XML DOM üzerinden veri okuma
const xmlVeri = xmlDoc.documentElement; // Kök element
const kitaplar = xmlVeri.getElementsByTagName("kitap");

for (let i = 0; i < kitaplar.length; i++) {
    let yazar = kitaplar[i].getElementsByTagName("yazar")[0].textContent;
    console.log("Yazar: " + yazar);
}`,
    codeLanguage: "javascript",
    notes: "XML DOM'da etiketlerin arasındaki boşluklar ve satır atlamaları da bazı tarayıcılar tarafından boş metin düğümleri (text nodes) olarak sayılabilir."
  },
  {
    id: "xml-xpath",
    category: "XML",
    title: "XPath",
    summary: "XPath (XML Path Language), bir XML belgesindeki düğümleri (elementler, öznitelikler, metinler vb.) sorgulamak ve bulmak için kullanılan bir sözdizimi dilidir. Bilgisayarlardaki dosya dizin yollarına benzer bir yol ifadesi (path expressions) kullanır. Çok büyük ve karmaşık XML dosyalarında aranan veriye doğrudan nokta atışı ulaşmayı sağlar.",
    points: [
      "Yol İfadeleri: '/' kök düğümden, '//' belgenin herhangi bir yerindeki eşleşen düğümlerden başlar.",
      "'@' karakteri öznitelikleri seçmek için kullanılır (örn: //@id).",
      "Koşullu filtrelemeler köşeli parantezler içinde belirtilir (örn: /kitaplar/kitap[fiyat > 50])."
    ],
    code: `<!-- Örnek XML Yapısı -->
<katalog>
  <urun kod="U101"><ad>Klavye</ad></urun>
  <urun kod="U102"><ad>Fare</ad></urun>
</katalog>

<!-- XPath Sorguları ve Anlamları:
 /katalog/urun       -> Katalog içindeki tüm ürün elementlerini seçer.
 //urun[@kod='U101']  -> kod özniteliği U101 olan ürünü seçer.
 //urun/ad/text()    -> Tüm ürünlerin isim metinlerini seçer.
-->`,
    codeLanguage: "xml",
    notes: "XPath, XSLT teknolojisinin temel yapı taşlarından biridir ve XSLT dönüşümlerinde düğümleri bulmak için kullanılır."
  },
  {
    id: "xml-xslt",
    category: "XML",
    title: "XSLT",
    summary: "XSLT (eXtensible Stylesheet Language Transformations), bir XML belgesini okuyarak onu HTML, XHTML, düz metin veya başka bir XML formatına dönüştürmek için kullanılan şablon tabanlı bir dildir. XML verisinin yapısını değiştirmek veya veriyi doğrudan web tarayıcısında şık bir web sayfası olarak görselleştirmek amacıyla kullanılır.",
    points: [
      "XML verisini biçimlendirme ve sunum katmanından (HTML/CSS) ayırır.",
      "Dönüşüm kuralları '<xsl:template>' etiketleri ve XPath sorgularıyla tanımlanır.",
      "Döngüler (<xsl:for-each>) ve koşullar (<xsl:if>, <xsl:choose>) barındırabilir."
    ],
    code: `<?xml version="1.0" encoding="UTF-8"?>
<!-- Basit bir XSLT Şablonu -->
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:template match="/">
    <html>
      <body>
        <h2>Ürün Listesi</h2>
        <ul>
          <xsl:for-each select="katalog/urun">
            <li><xsl:value-of select="ad"/></li>
          </xsl:for-each>
        </ul>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>`,
    codeLanguage: "xml",
    notes: "Bir XML belgesine XSLT uygulamak için XML'in prolog kısmına '<?xml-stylesheet type=\"text/xsl\" href=\"stil.xsl\"?>' bildirimi eklenir."
  },
  {
    id: "xml-vs-json",
    category: "XML",
    title: "XML ve JSON Karşılaştırması",
    summary: "XML ve JSON, günümüz web dünyasında verileri yapılandırmak ve aktarmak için kullanılan iki lider formattır. XML daha eski, kuralları sıkı, namespaces ve şema doğrulaması (XSD) gibi kurumsal özelliklere sahip zengin bir yapı sunarken; JSON ise JavaScript nesne yapısına dayanan, hafif, daha az yer kaplayan, okunması ve JS tarafından ayrıştırılması çok daha hızlı olan modern bir alternatiftir.",
    points: [
      "Veri Boyutu: JSON daha az sözdizimi karakteri (etiket yok) kullandığı için daha hafiftir ve bant genişliği tasarrufu sağlar.",
      "Veri Tipleri: JSON sayı, boolean ve dizileri doğrudan desteklerken; XML'de her şey metin (text) olarak saklanır.",
      "Kullanım Alanı: Modern web API'lerinde ve mobil uygulamalarda JSON standarttır; finansal, askeri ve eski entegrasyonlarda XML yaygındır."
    ],
    code: `<!-- XML Formatı -->
<kullanici>
  <ad>Can</ad>
  <yas>28</yas>
  <hobiler>Yazılım</hobiler>
  <hobiler>Müzik</hobiler>
</kullanici>

/* JSON Formatı (Aynı Veri) */
{
  "ad": "Can",
  "yas": 28,
  "hobiler": ["Yazılım", "Müzik"]
}`,
    codeLanguage: "javascript",
    notes: "JSON doğrudan tarayıcı tarafından eval() veya JSON.parse() ile anında JS nesnesine dönüştürülebilirken, XML için DOMParser ve düğüm tarama işlemleri gereklidir."
  },

  // ==========================================
  // JSON TOPICS (10 topics)
  // ==========================================
  {
    id: "json-intro",
    category: "JSON",
    title: "JSON Nedir?",
    summary: "JSON (JavaScript Object Notation), verileri depolamak ve farklı platformlar arasında taşımak için kullanılan hafif, metin tabanlı bir veri değişim formatıdır. İnsanlar tarafından kolayca okunup yazılabilir, makineler tarafından ise kolayca ayrıştırılıp oluşturulabilir. XML'e göre daha az yer kaplaması ve JavaScript ile doğrudan uyumlu olması nedeniyle günümüz web servislerinde ve API'lerde fiili standart haline gelmiştir.",
    points: [
      "Dil bağımsızdır; hemen hemen tüm modern programlama dilleri JSON formatını destekler.",
      "İstemci ile sunucu arasında yapılandırılmış veri alışverişi yapmanın en popüler yoludur.",
      "Dosya uzantısı '.json', medya türü ise 'application/json' şeklindedir."
    ],
    code: `{
  "platform": "Web Teknolojileri Akademisi",
  "kurs": "JSON Öğrenme Modülü",
  "aktif": true
}`,
    codeLanguage: "json",
    notes: "JSON, JavaScript nesne yazımına dayanmasına rağmen tamamen bağımsız bir veri formatıdır."
  },
  {
    id: "json-syntax",
    category: "JSON",
    title: "JSON Söz Dizimi",
    summary: "JSON söz dizimi, JavaScript nesne tanımlama kurallarının alt kümesine dayanır. Veriler anahtar-değer (key-value) çiftleri halinde saklanır. Veriler virgülle ayrılır, süslü parantezler '{}' nesneleri, köşeli parantezler '[]' ise dizileri temsil eder. En önemli kural, anahtarların (keys) ve dize (string) değerlerinin her zaman çift tırnak (\"\") içinde yazılmak zorunda olmasıdır; tek tırnak kullanımı geçersizdir.",
    points: [
      "Anahtar-değer çiftleri iki nokta üst üste ':' ile ayrılır.",
      "JSON nesneleri süslü parantez '{}' içinde tutulur.",
      "JSON dizileri köşeli parantez '[]' içinde virgülle ayrılmış elemanlar barındırır."
    ],
    code: `{
  "ad": "Ahmet",
  "yas": 23,
  "hobi": ["kodlama", "müzik"]
}`,
    codeLanguage: "json",
    notes: "JSON verisinde son elemandan sonra asla virgül (trailing comma) konulmamalıdır; bu durum parse hatalarına yol açar."
  },
  {
    id: "json-types",
    category: "JSON",
    title: "JSON Veri Tipleri",
    summary: "JSON değerleri yalnızca belirli temel veri tiplerinden oluşabilir. Bu veri tipleri: String (çift tırnaklı karakter dizisi), Number (tam veya ondalıklı sayı), Object (JSON nesnesi), Array (sıralı değer listesi), Boolean (true veya false) ve Null'dur. JavaScript'ten farklı olarak JSON içinde fonksiyon (function), tarih (date) nesneleri veya undefined (tanımsız) değerleri doğrudan taşınamaz.",
    points: [
      "Desteklenenler: String, Number, Object, Array, Boolean, Null.",
      "Desteklenmeyenler: Function, Date, Undefined, NaN.",
      "Tüm sayılar (tam ve ondalık) tek bir Number tipi altında toplanır."
    ],
    code: `{
  "isim": "Zeynep",
  "boy": 1.72,
  "ehliyet": true,
  "sertifikalar": null
}`,
    codeLanguage: "json",
    notes: "Tarih verisi iletmek için tarihler genellikle ISO 8601 standardına uygun string formatında (örn: '2026-06-08T15:00:00Z') saklanır."
  },
  {
    id: "json-objects",
    category: "JSON",
    title: "JSON Nesneleri",
    summary: "JSON nesneleri, süslü parantezler '{}' içine yerleştirilmiş, sırasız anahtar-değer çiftlerinden oluşur. Her anahtar bir string olmak zorundadır ve her değer geçerli herhangi bir JSON tipi (diğer nesneler de dahil) olabilir. Bu sayede karmaşık ve hiyerarşik veri yapıları kolayca modellenebilir. JavaScript'e aktarıldığında nokta (.) veya köşeli parantez ([]) notasyonu ile özelliklerine erişilebilir.",
    points: [
      "Nesneler iç içe yerleştirilerek karmaşık ağaç yapıları kurulabilir.",
      "Anahtar isimleri benzersiz olmalıdır; aksi halde veriyi okuyan parser son eşleşen değeri alabilir.",
      "Format: { \"anahtar1\": deger1, \"anahtar2\": deger2 }"
    ],
    code: `{
  "personel": {
    "kimlik": 1024,
    "iletisim": {
      "eposta": "can@akademi.com",
      "tel": "555-1234"
    }
  }
}`,
    codeLanguage: "json",
    notes: "İç içe nesnelerin derinliği arttıkça veriyi ayrıştırma ve bellekte yönetme maliyeti artar."
  },
  {
    id: "json-arrays",
    category: "JSON",
    title: "JSON Dizileri",
    summary: "JSON dizileri, köşeli parantezler '[]' içine yazılan, sıralı değer listeleridir. Dizi içindeki elemanlar farklı veri türlerinden (sayı, string, nesne, hatta başka diziler) oluşabilir ve birbirlerinden virgülle ayrılırlar. Web servislerinden gelen veriler genellikle nesneler içeren büyük bir JSON dizisi formatındadır (Array of Objects).",
    points: [
      "Dizi elemanları 0 tabanlı indeks sırasına göre saklanır.",
      "Farklı veri türleri aynı dizi içinde karmaşık olarak yer alabilir.",
      "Format: [ deger1, deger2, deger3 ]"
    ],
    code: `[
  { "kitap": "Nutuk", "yazar": "Atatürk" },
  { "kitap": "Sefiller", "yazar": "Victor Hugo" }
]`,
    codeLanguage: "json",
    notes: "JavaScript dizilerinden farklı olarak JSON dizilerine dinamik olarak metot veya özellik eklenemez, sadece statik veri saklarlar."
  },
  {
    id: "json-parse",
    category: "JSON",
    title: "JSON Parse()",
    summary: "Tarayıcıya sunucudan veya Local Storage'dan gelen veriler düz metin (string) formatındadır. Bu verileri JavaScript nesnesi olarak kullanabilmek için asıl nesne yapısına dönüştürmemiz gerekir. Bu işlemi yerleşik 'JSON.parse()' metodu gerçekleştirir. Ayrıştırma sırasında sözdizimi hatalı bir JSON string iletilirse JavaScript 'SyntaxError' hatası fırlatır.",
    points: [
      "JSON.parse(text): JSON formatındaki metni JavaScript nesnesine/dizisine çevirir.",
      "İsteğe bağlı ikinci parametre olan 'reviver' fonksiyonu ile veriler parse edilirken dönüştürülebilir.",
      "Hatalı JSON durumlarında uygulamanın çökmesini önlemek için try-catch bloğu kullanılmalıdır."
    ],
    code: `const jsonText = '{"ad":"Burak","yas":29}';

try {
    const user = JSON.parse(jsonText);
    console.log(user.ad); // Burak
} catch (error) {
    console.error("JSON parse hatası: " + error.message);
}`,
    codeLanguage: "javascript",
    notes: "Parse işlemine gönderilen string ifadenin çift tırnak kurallarına tam olarak uyan, geçerli bir JSON dizesi olması zorunludur."
  },
  {
    id: "json-stringify",
    category: "JSON",
    title: "JSON Stringify()",
    summary: "Sunucuya veri göndermek veya Local Storage içine veri yazmak istediğimizde, JavaScript nesnelerimizi düz metin (string) formatına dönüştürmemiz gerekir. 'JSON.stringify()' metodu, bir JavaScript nesnesini veya değerini JSON string formatına çevirir. Dönüşüm esnasında nesne içindeki fonksiyonlar ve undefined değerler otomatik olarak elenir.",
    points: [
      "JSON.stringify(value): Nesneyi string formatına dönüştürür.",
      "İkinci parametre (replacer): Filtreleme veya dönüştürme yapmak için kullanılabilir.",
      "Üçüncü parametre (space): Çıktıyı okunabilir kılmak için girinti (boşluk) ekler."
    ],
    code: `const ogrenci = {
    ad: "Merve",
    yas: 21,
    bilgiGoster: function() { return this.ad; } // Stringify bunu eler!
};

const jsonString = JSON.stringify(ogrenci, null, 2);
console.log(jsonString);
// Çıktı:
// {
//   "ad": "Merve",
//   "yas": 21
// }`,
    codeLanguage: "javascript",
    notes: "Stringify işlemi, döngüsel referansa (circular reference) sahip nesneler (örneğin birbirini gösteren iki nesne) üzerinde çalıştırıldığında hata fırlatır."
  },
  {
    id: "json-api",
    category: "JSON",
    title: "API ve JSON Kullanımı",
    summary: "Günümüz modern web mimarilerinde (RESTful API), istemci (frontend) ve sunucu (backend) arasındaki tüm iletişim genellikle JSON formatındaki verilerle sağlanır. İstemci, sunucuya veri gönderirken HTTP isteğinin gövdesine (body) JSON string ekler ve 'Content-Type: application/json' başlığını tanımlar. Sunucu da cevabı (response) benzer şekilde JSON olarak döner.",
    points: [
      "Sunucuya JSON verisi gönderirken HTTP header alanına 'Content-Type: application/json' eklenmelidir.",
      "API yanıtları genellikle asenkron olarak alınır ve 'response.json()' ile çözümlenir.",
      "Hafif yapısı sayesinde mobil uygulamalarda ve web servislerinde yüksek performans sağlar."
    ],
    code: `// Sunucuya POST isteği ile JSON veri gönderme
const yeniVeri = { baslik: "Deneme", govde: "JSON API Testi" };

fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(yeniVeri)
})
.then(res => res.json())
.then(result => console.log("Eklendi. ID: " + result.id));`,
    codeLanguage: "javascript",
    notes: "API geliştirirken JSON verilerinde büyük/küçük harf tutarlılığı (genellikle camelCase kullanımı) standartlar açısından önemlidir."
  },
  {
    id: "json-ajax",
    category: "JSON",
    title: "AJAX ile JSON Verisi",
    summary: "AJAX teknikleriyle sunuculardan dinamik olarak JSON verisi çekilerek sayfalar yenilenmeden güncellenir. jQuery kütüphanesi, AJAX üzerinden gelen JSON verilerini otomatik olarak algılayıp JavaScript nesnesine parse eden hazır metotlar ($.getJSON veya $.ajax) sunar. Bu durum, veri çekme kodlarını sadeleştirir.",
    points: [
      "$.getJSON(url, successCallback) metodu en hızlı JSON çekme kısayoludur.",
      "Gelen veri otomatik olarak JSON.parse işlemine tabi tutulduğu için doğrudan nesne olarak kullanılabilir.",
      "Vanilla JS Fetch API'deki .then(res => res.json()) aşamasını jQuery kendi içinde halleder."
    ],
    code: `$(document).ready(function() {
    // jQuery getJSON kullanarak veri çekme
    $.getJSON("https://jsonplaceholder.typicode.com/todos/1", function(data) {
        $("#todoTitle").text(data.title);
        if (data.completed) {
            $("#todoStatus").addClass("text-success").text("Tamamlandı");
        }
    });
});`,
    codeLanguage: "javascript",
    notes: "jQuery AJAX isteklerinde 'dataType: \"json\"' parametresi girilerek gelen verinin JSON olarak yorumlanması garanti altına alınabilir."
  },
  {
    id: "json-vs-xml",
    category: "JSON",
    title: "JSON ve XML Karşılaştırması",
    summary: "JSON ve XML veri yapılandırma ve aktarma amacıyla kullanılan iki temel standarttır. XML daha eski, harf kalabalığı olan, etiket tabanlı ve kendi şema kontrol dili (XSD, DTD) olan zengin bir yapı sunarken; JSON ise çok daha hafif, hızlı ayrıştırılan, JavaScript ile doğrudan entegre olan modern bir alternatiftir. Günümüz REST servislerinde JSON tercih edilirken, SOAP protokolleri ve büyük kurumsal arşivlemelerde XML kullanımı devam etmektedir.",
    points: [
      "Hız: JSON etiket kapatma kalabalığı barındırmadığı için daha hızlı ayrıştırılır (parse edilir) ve boyut olarak küçüktür.",
      "Veri Tipleri: JSON sayı, dizi ve boolean tiplerini yerel olarak destekler; XML'de her veri düz metindir.",
      "Güvenlik ve Doğrulama: XML, şema doğrulaması (Schema Validation) ve namespaces desteğiyle büyük kurumsal projelerde daha avantajlıdır."
    ],
    code: `<!-- XML Gösterimi -->
<ogrenci>
  <ad>Kaya</ad>
  <numara>405</numara>
</ogrenci>

/* JSON Gösterimi (Aynı Veri) */
{
  "ad": "Kaya",
  "numara": 405
}`,
    codeLanguage: "javascript",
    notes: "JSON'da veri doğrulama için 'JSON Schema' standardı bulunsa da XML Schema (XSD) kadar yaygın ve entegre araç desteğine sahip değildir."
  },
  // ==========================================
  // JSON TOPICS (7 topics)
  // ==========================================
  {
    id: "json-intro",
    category: "JSON",
    title: "JSON Nedir?",
    summary: "JSON (JavaScript Object Notation), verileri saklamak ve sunucu ile istemci arasında taşımak için kullanılan hafif, okunması ve yazılması kolay bir veri formatıdır. Başlangıçta JavaScript nesne sözdizimine dayanarak tasarlanmış olsa da günümüzde programlama dilinden tamamen bağımsızdır ve tüm modern diller tarafından desteklenir.",
    points: [
      "JSON, yapılandırılmış verileri temsil etmek için düz metin (text) formatını kullanır.",
      "XML'e kıyasla daha hafif ve hızlıdır, daha az karakter kullanır.",
      "Modern Web API'lerinin neredeyse tamamı veri alışverişi için JSON kullanmaktadır."
    ],
    code: `{
  "okul": "Teknoloji Üniversitesi",
  "fakulte": "Mühendislik",
  "kurulus": 1992
}`,
    codeLanguage: "json",
    notes: "JSON dosyaları genellikle .json uzantısı ile kaydedilir ve sunucu iletişiminde 'application/json' MIME tipini kullanır."
  },
  {
    id: "json-syntax",
    category: "JSON",
    title: "JSON Sözdizimi",
    summary: "JSON sözdizimi, katı kuralları olan basit bir yapıya sahiptir. Veriler her zaman anahtar-değer (key-value) çiftleri halinde yazılır. JavaScript nesnelerinin aksine, JSON'da tüm anahtar isimleri (key) mutlaka çift tırnak işareti içinde yazılmak zorundadır. Anahtar ve değer iki nokta üst üste (:) ile, çiftler ise virgül (,) ile ayrılır.",
    points: [
      "Tüm anahtarlar çift tırnak (\"anahtar\") içinde olmalıdır.",
      "Tek tırnak (') JSON'da kullanılamaz, hata verir.",
      "Son elemandan sonra virgül (trailing comma) konulamaz."
    ],
    code: `// Doğru JSON Formatı
{
  "isim": "Ahmet",
  "sehir": "İstanbul"
}

// Yanlış JSON (Hata Verir!)
{
  isim: 'Ahmet', // Anahtar tırnaksız, değer tek tırnaklı
  "sehir": "İstanbul", // Sondaki virgül hata verir!
}`,
    codeLanguage: "javascript",
    notes: "Eğer JSON dosyasında bir sözdizimi hatası varsa (örneğin fazladan bir virgül veya eksik bir tırnak), dosya okunamayacak ve parsing hatası verecektir."
  },
  {
    id: "json-datatypes",
    category: "JSON",
    title: "JSON Veri Tipleri",
    summary: "JSON, sınırlı sayıda temel veri tipini destekler. Bu tipler: String, Number, Object (JSON nesnesi), Array (dizi), Boolean (true/false) ve null'dır. JavaScript'te bulunan 'undefined', 'Function', 'Symbol' veya 'Date' nesneleri JSON standardında desteklenmez. Tarihler genellikle string olarak (ISO 8601 formatında) gönderilir.",
    points: [
      "String: Çift tırnak içinde metin.",
      "Number: Tamsayı veya ondalıklı sayı (tırnaksız).",
      "Boolean / Null: true, false ve null değerleri."
    ],
    code: `{
  "ad": "Veli",           // String
  "yas": 25,              // Number
  "mezunMu": true,        // Boolean
  "iseGirisTarihi": null, // Null
  "hobiler": ["Kitap"]    // Array
}`,
    codeLanguage: "json",
    notes: "JavaScript'te bir nesneyi JSON'a çevirirken içindeki fonksiyonlar (metotlar) ve 'undefined' olan alanlar sessizce silinir."
  },
  {
    id: "json-arrays",
    category: "JSON",
    title: "JSON Dizileri",
    summary: "JSON dizileri, köşeli parantezler [] içinde virgülle ayrılmış sıralı değerler listesidir. Bir JSON dizisi, JSON'un desteklediği herhangi bir veri tipini içerebilir. Genellikle aynı türden nesnelerin (örneğin kullanıcılar listesi, ürünler listesi) listesini taşımak için kullanılır.",
    points: [
      "Köşeli parantez [] ile tanımlanır.",
      "İçindeki her bir eleman virgül ile ayrılır.",
      "Farklı veri tiplerini aynı dizide barındırmak mümkündür ancak pratikte genellikle aynı yapıda nesneler tutulur."
    ],
    code: `[
  "Elma",
  "Armut",
  "Muz",
  {
    "sebze": "Ispanak",
    "miktar": 2
  }
]`,
    codeLanguage: "json",
    notes: "Bir JSON dosyasının en dıştaki sarmalayıcısı (kök elemanı) süslü parantezli bir nesne {} olabileceği gibi, köşeli parantezli bir dizi [] de olabilir."
  },
  {
    id: "json-objects",
    category: "JSON",
    title: "JSON Nesneleri",
    summary: "JSON nesneleri, süslü parantezler {} içinde anahtar-değer çiftlerinden oluşan veri kümeleridir. Nesneler iç içe yerleştirilebilir (nested objects), bu sayede karmaşık hiyerarşik veri yapıları oluşturulabilir. Bir API'den gelen veriler genellikle büyük ve karmaşık bir JSON nesnesi formatındadır.",
    points: [
      "Nesneler süslü parantez {} ile tanımlanır.",
      "Bir nesnenin içindeki değer, başka bir nesne veya dizi olabilir.",
      "Ağaç (tree) yapısında verileri ifade etmek için iç içe (nested) nesneler çok kullanışlıdır."
    ],
    code: `{
  "id": 1,
  "kullanici": {
    "isim": "Zeynep",
    "iletisim": {
      "email": "zeynep@example.com",
      "telefon": "555-1234"
    }
  }
}`,
    codeLanguage: "json",
    notes: "Veri okurken iç içe yapıları JavaScript'te nokta notasyonuyla sırayla çağırırız: data.kullanici.iletisim.email"
  },
  {
    id: "json-parse",
    category: "JSON",
    title: "JSON.parse() Metodu",
    summary: "Bir sunucudan veya yerel depolamadan (localStorage) okunan veriler her zaman düz metin (string) formatındadır. Bu JSON string'ini JavaScript'in kullanabileceği gerçek bir nesneye (veya diziye) dönüştürmek için 'JSON.parse()' metodu kullanılır.",
    points: [
      "JSON metnini, JavaScript nesnesine ayrıştırır (deserialize).",
      "String'in geçerli bir JSON formatında olması zorunludur.",
      "Eğer string bozuk bir JSON içeriyorsa (örneğin eksik bir virgül), program 'SyntaxError' hatası fırlatarak çöker."
    ],
    code: `// Sunucudan gelen JSON string'i
let sunucuYaniti = '{"ad": "Emre", "yas": 30}';

// String'i JS nesnesine dönüştürme
let kullanici = JSON.parse(sunucuYaniti);

// Artık özelliklerine erişebiliriz
console.log(kullanici.ad); // Çıktı: Emre`,
    codeLanguage: "javascript",
    notes: "Gerçek dünya uygulamalarında JSON.parse() kullanılırken hata fırlatma riskine karşı genellikle 'try-catch' blokları içine yazılır."
  },
  {
    id: "json-stringify",
    category: "JSON",
    title: "JSON.stringify() Metodu",
    summary: "JavaScript uygulamanızdaki bir nesneyi bir sunucuya (API'ye) göndermek veya yerel depolamada saklamak istediğinizde, nesneyi string (metin) formatına dönüştürmeniz gerekir. Bunun için JavaScript'te 'JSON.stringify()' metodu kullanılır.",
    points: [
      "JavaScript nesnesini veya dizisini JSON formatında string'e dönüştürür (serialize).",
      "İsteğe bağlı parametreler alarak, dönen string'in daha okunabilir olması için girinti (boşluk) eklenebilir.",
      "Nesne içindeki fonksiyonları, undefined değerleri ve Symbol'leri otomatik olarak atlar."
    ],
    code: `let sepet = {
  urun: "Laptop",
  fiyat: 15000,
  adet: 1
};

// Nesneyi metne dönüştürme
let jsonMetin = JSON.stringify(sepet);
console.log(jsonMetin); 
// Çıktı: {"urun":"Laptop","fiyat":15000,"adet":1}

// Okunabilir formatta (girintili) yazdırma
let formatliJson = JSON.stringify(sepet, null, 2);`,
    codeLanguage: "javascript",
    notes: "API'lere POST isteği atarken body kısmına JavaScript nesnesi yerine her zaman JSON.stringify() ile dönüştürülmüş metin konur."
  }
];

