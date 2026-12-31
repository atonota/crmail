# crmail çalışma sözleşmesi

## Teslim kapsamı

Bu aşama kaynaklı araştırma, fizibilite, UX, mimari ve sekiz fazlık yol haritası ile bunları yayımlayan dokümantasyon sitesidir. Canlı Frappe CRM ürünü geliştirilmiş veya üretimde çalışıyor değildir. GitHub Pages yalnız public dokümantasyonu sunar; kimlik doğrulamalı ürün arka ucu, e-posta alıcıları, taslaklar, SMTP kimlik bilgileri ve müşteri verileri burada yer almaz.

## Mimari sınırlar

- Ürün son kullanıcı arayüzü Astro + React/Mantine; Frappe Framework/CRM backend headless hedeflenir. İdari Desk gereksinimleri araştırmada ayrıca kaydedilir.
- GrapesJS/MJML görsel editörünü koru; tuvali Mantine bileşenleriyle yeniden yazma. Editor chunklarını yalnız düzenleme yolculuğunda yükle.
- TanStack araçlarını somut ihtiyaca göre seç; iki routing sahibinden, kopyalanan server state'ten ve gereksiz bağımlılıklardan kaçın.
- Ürün görsel estetiği öneriler ve karar kapılarıdır; kullanıcı seçimi olmadan onaylanmış ürün tasarımı sayılmaz. Dokümantasyon sitesinin semi-flat 2.0 yaklaşımı ayrı bir sunum kararıdır.
- Teknik iddialar kaynak, tarih, sürüm/commit ve kanıt türü içerir. Önerilen metrikler gerçek ölçüm veya PoC başarısı olarak sunulmaz.
- Gerçek unknown unknowns önceden eksiksiz listelenemez. Bilinen açık soruları keşif yöntemlerinden ayır.
- Claude bağımsız belgeleri korunur. Uzlaştırma ayrı belgede yapılır; büyük çatışmalarda kullanıcı tercihi gereği Claude görüşüne öncelik verilir, doğrulanmış çelişkiler ve belirsizlikler gizlenmez.

## Kalıcı kişisel kurallar

- Yeni commit author ve committer yalnız `karacaismail <35493655+karacaismail@users.noreply.github.com>` olur. Co-author, bot, generated-with veya oturum trailer ekleme.
- `/Users/w6x/.config/git/author-guard/hooks` korunur; hook atlama veya hooksPath değişikliği yasaktır. Başka kişilerin upstream commitlerini yeniden yazma.
- Repo public olur; bu servis/veri erişimini public yapmaz. Kullanıcı onaylamadan proje lisansı seçme veya değiştirme.
- Secret, gerçek `.env`, erişim bilgisi, yedek ve kişisel verileri yayımlama. `work/` dış yayıma ve Git'e kapalıdır.
- Emoji kullanma.
- Bu Mac'te Colima `factory`; Docker Desktop kullanılmaz. Mevcut servisler yeniden başlatılmaz. Bu teslim container gerektirmez.
- Altyapı/güvenlik/CI/CD/deploy teknik sahibi Hüseyin Cengiz; GoDaddy/DNS uygulama sahibi insan Asistan Hüseyin. Bu roller otomatik mesaj veya sunucu değişikliği yetkisi vermez.

## UI ve doğrulama

- Ortak kaynak `/Users/w6x/.claude/skills/coding-standards/SKILL.md` ve ilgili `references/resolution.md`, `typescript.md`, `verification.md`, `adaptive-ui.md`, `adaptive-qa.md` uygulanır.
- Renk, tipografi, boşluk, gölge, radius ve etkileşim durumlarını merkezi semantik tokenlarla yönet; AtonotA mevcut marka renklerini temel al. Hazır Mantine temasını tasarım kararı sayma.
- 320 CSS px kritik okuma/gezinme yolculuğuyla başla; 360/375/390, yatay, tablet, masaüstü ve içerik breakpoint sınırlarını doğrula. Cihaz adı/UA ile deneyim seçme.
- Tek focus-visible göstergesi yalnız odaklanan kontrolde olur. Dropdown varsa erişilebilir Mantine/headless bileşeni kullan; native select paneli yeterli değildir.
- GitHub Pages production build, alt yol `/crmail/`, doğrudan sayfa erişimi, linkler, klavye, arama, overflow ve gerçek network requestlerini doğrula. Emülasyon gerçek Safari/iPhone sertifikasyonu değildir.
- Bağımsız salt okunur standart/QA incelemesi gerekir. `/Users/w6x/.claude/agents/standards-reviewer.md` sözleşmesi geçerlidir: inceleyici komut, dosya değişikliği, kurulum veya yeni inceleyici çalıştırmaz. Ana ajan kontrolleri çalıştırır ve gerçek kaynak/çıktıyı verir.
- Geçen/başarısız/çalıştırılmayan/uygulanmayan kontroller ayrı kaydedilir. Dokümanlarda önerilen PoC ve ürün testleri çalıştırılmış sayılmaz.

### Tıklama, dokunma ve klavye odağı kabul kriterleri

**Fareyle tıklama veya dokunma sonucunda tablo, kart, bölüm ve üst kapsayıcıların tamamında odak çerçevesi oluşmamalıdır. Klavye ile gezinirken görünür odak korunmalı; yalnızca odaklanan etkileşimli öğede, tek bir odak göstergesi bulunmalıdır.**

Kaydırılabilir tablo klavyeyle odaklanmayı gerektiriyorsa, yalnızca klavye odağında gösterge çıkmalıdır.

#### Teknik koşullar

- `:focus` yerine uygun şekilde `:focus-visible` kullanılmalı; kapsayıcılara `:focus-within` çerçevesi verilmemeli.
- Gereksiz `tabindex="0"` kaldırılmalı. Klavyeyle kaydırma için gerekli odaklanabilirlik korunmalı.
- Global `outline: none` ile klavye odağı gizlenmemeli.
- Chromium, Firefox ve Safari'de tıklama, dokunma ve Tab/Shift+Tab senaryoları doğrulanmalı.
- Çerçeve kaynağı hesaplanmış stillerden (computed styles) teşhis edilmeli; `border`, `outline` ve `box-shadow` birleşimiyle çift veya üçlü odak çerçevesi üretilmemeli.
- Gerçek Safari doğrulaması ile WebKit emülasyonu ayrı raporlanmalı; çalıştırılmayan kontrol başarılı sayılmamalı.

### Akışkan tablolar ve sütun genişliği kabul kriterleri

**Tablo sütunları, içerik türüne göre okunabilir minimum genişliklerini korumalıdır. Başlıklar ve model adları kelime ortasından bölünmemeli; metin yalnızca kelimeler arasından doğal biçimde sarılmalıdır. Açıklama sütunları kalan alanı esnek paylaşmalıdır.**

**Ekran daraldığında sütunları sıkıştırmak veya yazıyı küçültmek yerine, tablo kendi kapsayıcısı içinde yatay kaydırılmalıdır. Sayfanın tamamında yatay taşma oluşmamalıdır.**

#### Doğrulama koşulları

- `DocType`, `Template`, `Proposal` gibi kelimeler parçalanmamalı.
- Uzun model adları ve gerçek içerikle test edilmeli; yalnızca kısa örneklerle doğrulanmamalı.
- 320, 360, 375, 390 px, tablet ve masaüstünde okunabilirlik korunmalı.
- Chromium, Firefox ve Safari'de dokunma, fare ve klavyeyle kaydırma çalışmalı.
- İlk sütunda zorlayıcı `word-break: break-all` veya `overflow-wrap: anywhere` kullanılmamalı.

### Minimum metin boyutu kabul kriterleri

- Web arayüzündeki tüm okunabilir metinlerin minimum boyutu **1rem ve üzeri** olmalıdır. Gövde, tablo, başlık, etiket, yardımcı metin, metadata, rozet, tooltip, kod, form kontrolü ve hata mesajları bu kurala dahildir.
- Kök yazı boyutu tarayıcı/kullanıcı tercihini korumalıdır; `html` boyutunu küçülterek 1rem kuralı dolaylı biçimde aşılmamalıdır. Tipografi merkezi semantik tokenlarla yönetilmelidir.
- `clamp()` minimumları ve kütüphane tipografi ayarları 1rem altına inmemelidir. Alt öğelerdeki `em`, yüzde veya sabit piksel değerleri hesaplanmış metin boyutunu 1rem altına düşürmemelidir.
- Dar ekrana sığdırmak için metin küçültülmemelidir; akışkan yerleşim, doğal satır sarımı ve gerektiğinde tablo içinde kaydırma kullanılmalıdır.
- 320, 360, 375, 390 px, tablet ve masaüstünde; açılan panel, form ve hata durumları dahil hesaplanmış yazı boyutları doğrulanmalıdır. Kullanıcının kök yazı boyutunu büyütmesi ve zoom okunabilirliği veya işlevi bozmamalıdır.


### Okuma genişliği ile veri alanını ayırma

- Paragraf satır uzunluğu sınırı üst içerik kapsayıcısını, tabloları, kod bloklarını veya veri görselleştirmelerini daraltmamalıdır. Okuma genişliği yalnız metin bloklarına uygulanmalıdır.
- Tablo, navigasyon ve belge içi rehber ayrıldıktan sonra kalan içerik sütununun tamamını kullanmalıdır. Sağda kullanılabilir içerik alanı varken gereksiz yatay kaydırma oluşturulmamalıdır.
- Yatay kaydırma, tablonun okunabilir minimum genişliği gerçek kullanılabilir alana sığmadığında kullanılmalıdır; metin küçültülmemeli veya sözcükler parçalanmamalıdır.
- Regresyon kontrolü yalnız sayfa taşmasını değil, tablo kapsayıcısının ayrılan grid/flex alanını kullanmasını da ölçmelidir. Gerçek geniş tabloyla 320 px, ilgili breakpoint N−1/N/N+1 ve 1440/1920/2136 px örnekleri doğrulanmalıdır.

## Komutlar

- Kurulum: `pnpm install --frozen-lockfile`.
- Kontroller: `pnpm test`, `pnpm check` (Astro/TypeScript), `pnpm format:check`.
- Üretim: `pnpm build`, `pnpm check:links`.
- Astro SSR interaktif kontrolü event handler hazır olmadan kullanılabilir gösterme; native disabled/aria-busy ile hydration sınırını koru. Geciktirilmiş JS regresyonunu koru; statik gezinme JS gerektirmez.
- Görsel referanslar `tests/visual.spec.ts-snapshots/` içinde motor/platform bazında ayrılır; yeni/değişen adayları bağımsız incele, mevcut görselleri topluca güncelleme.
- Tarayıcı: `pnpm test:browser`; izole test preview 127.0.0.1:45873. Config yeni browser download yapmaz; CI Playwright exact sürümüyle binaries kurar. Mevcut yerel executable env override varsayılan CI kapsamını değiştirmez.
- Dev/preview: `pnpm dev`, `pnpm preview --port 4321`; yalnız loopback.
- `pnpm lint` Astro/typecheck alias'ıdır; bağımsız ESLint denetimi gibi raporlanmaz.
- Observed latest sürümler araştırma notlarında; gerçek exact dependency resolution lockfile'da; Node runtime sonucu QA'da ayrı kaydedilir.
- Kalıcı CI `.github/workflows/pages.yml` build, type/unit/format/link ve Chromium/Firefox/WebKit kapılarıyla docs yayını yapar. Bu workflow branch protection'ın ayrıca kurulmuş olduğu anlamına gelmez.

<!-- eposta:basla -->
## E-posta kuralı: test edilmiş standart

Bu kural proje sahibinin 29 Aralık 2026 Salı günkü kalıcı kararıdır. Kural e-posta ile ilgili bütün geliştirmelerde geçerlidir. Şablon, imza, otomasyon, bildirim ve gönderim kodu buna dahildir.

- İşe başlamadan önce [e-posta standardı](https://github.com/cronbi-com/cronbi-chat/blob/main/docs/EPOSTA-STANDARDI.md) belgesini okuyun ve uygulayın.
- Belgedeki kurallar denendi ve karara bağlandı. Onları baştan tartışmayın.
- Yeni bir yöntemi önce gerçek posta programında deneyin. Sonra kararı proje sahibine sorun.
- Logoyu beyaz zeminli PNG yapın ve e-postaya CID ile ekleyin. SVG, `data:image` ve dış resim göndermeyin.
- Resme marka adını taşıyan `alt` yazısı, `width` ve `height` yazın.
- Logo eklenirken hata çıkarsa e-posta yine gitsin.
- E-posta 320 pikselde taşmasın ve koyu modda okunsun. Yazı en az 14 piksel olsun.
- Düz metin sürümünü ve abonelikten çıkma bağlantısını koruyun.
- Dış resmi ve `data:image` resmini yakalayan bir test bulunsun.
- Deneme e-postasını müşteriye göndermeyin.
- Denenmeyen posta programlarını PR metnine yazın.
<!-- eposta:bitir -->

<!-- frappe-saas-versioning:begin -->
## Kalıcı sürümleme kuralı

Sürüm, yayın, etiket ve değişiklik günlüğü için `frappe-saas-versioning` rehberini kullanın.
Projede `VERSIONING.md` varsa önce bu dosyayı okuyun.
Son yayımlanan davranışı test ve belgelerle karşılaştırın.

- Eski davranışı geri getiren onarıma `fix` yazın.
- Ölçüm aynı işin hızlandığını gösteriyorsa `perf` yazın.
- Kullanıcı ilk kez yeni bir iş yapabiliyorsa `feat` yazın.
- Kapasite artışı tek başına yeni özellik sayılmaz.
- Davranış değişmiyorsa iç düzenlemeye `refactor` yazın.
- Yalnız Astro içeriği değiştiyse `content` yazın.
- Eski kullanım bozulursa türe `!` ekleyin. Geçişi ve geri dönüşü açıklayın.
- Kanıt eksikse `incele` yazın. Belirsiz işi yeni özellik saymayın.

On ayrı yetenek birikince tek özellik yayını çıkar.
Aynı yeteneği bütün katmanlarda bir kez sayın.
Erken yayın gerekiyorsa gerekçeyi kaydedin.
Onarım, güvenlik ve uyumluluk işleri bu eşiği beklemez.
Her onarımı değişiklik günlüğünde ayrı gösterin.

Her bağımsız Frappe uygulaması kendi SemVer numarasını taşır.
Ant Design paneli ve Astro sitesi de ayrı numaralanır.
SemVer büyük sürüm, küçük sürüm ve yama numarasından oluşur.
Sürüm önerisinde her bileşene en yüksek etkiyi bir kez uygulayın.
Sürüm numarasını ona bölmeyin.
Ürünün bütünü için yıl, ay ve sıra kullanın.
Ürünün olgunluğunu ayrıca belirtin.

Değişiklik isteğini (PR) açınca başlık türünü denetleyin.
Birleştirmeden önce denetimi yineleyin.
Rehberin kökünde `python3 scripts/tur_denetle.py <sahip/depo> <PR numarası> --uygula` komutunu çalıştırın.
Araç açık hatayı düzeltir. Emin olamazsa “tür belirsiz” etiketi koyar.
Araç hiçbir başlığı `feat` yapmaz.
Tür denetimini zorunlu tutmayın. Hatalı tür birleşmeyi veya kuyruğu durdurmaz.
Yayını hazırlarken belirsiz türleri yeniden inceleyin.
Araç çalışmazsa sonucu teslim notuna yazın.

Ajan yalnız sürüm önerir. Etiketi yetkili yayın işi oluşturur.
Yayımlanmış etiketleri değiştirmeyin.
<!-- frappe-saas-versioning:end -->
