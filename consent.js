/* ==========================================================================
   ACİLBİ / BACK ME — KVKK ONAY MODÜLÜ
   --------------------------------------------------------------------------
   - Setup sayfalarında form görünmeden önce onay ekranını gösterir.
   - Onay, kullanıcı "Kaydet"e bastığında şifreyle birlikte /consent'e
     gönderilir ve Worker tarafından KV'ye (ispat kaydı) yazılır.

   METİN REVİZYONU NASIL YAPILIR?
   1) Aşağıdaki DOCS içinde ilgili belgenin metnini değiştirin.
   2) O belgenin "rev" değerini 1 artırın ve "date" alanını güncelleyin.
   3) Dosyayı GitHub'a yükleyin. Başka hiçbir yere dokunmanız gerekmez.
   Eski revizyonların metni GitHub geçmişinde (commit history) kalır.
   ========================================================================== */
(function () {
  "use strict";

  // ---- VERİ SORUMLUSU BİLGİLERİ (KENDİ BİLGİLERİNİZLE DOLDURUN) ----
  var VS = {
    name: "[ILKER USTA]",
    address: "[-]",
    email: "[ilkerust@gmail.com]",
    kep: "[—]",
    site: "acilbi.net"
  };

  var scriptEl = document.currentScript;
  var KIND = (scriptEl && scriptEl.getAttribute("data-kind")) === "item" ? "item" : "person";

  // ======================================================================
  // BELGELER
  // ======================================================================
  var DOCS = {
    AYD: {
      no: "ACB-AYD-01", rev: 1, date: "03.12.2026",
      title: { tr: "Kişisel Verilerin İşlenmesine İlişkin Aydınlatma Metni", en: "Privacy Notice" },
      body: {
        tr:
"<p>6698 sayılı Kişisel Verilerin Korunması Kanunu (\"KVKK\") m.10 uyarınca, veri sorumlusu sıfatıyla <b>" + VS.name + "</b> (\"Acilbi\") olarak kişisel verilerinizin işlenmesine ilişkin sizi bilgilendiririz. Bu metin Acil Bilgi Bilekliği (Acilbi) ve Kayıp Eşya Etiketi (Back Me) ürünlerini kapsar.</p>" +
"<h4>1. Veri sorumlusu</h4><p>" + VS.name + "<br>Adres: " + VS.address + "<br>E-posta: " + VS.email + "<br>KEP: " + VS.kep + "</p>" +
"<h4>2. İşlenen kişisel veriler</h4><ul>" +
"<li><b>Bileklik kullanıcıları:</b> ad soyad, doğum yılı; kan grubu, kronik rahatsızlıklar, rutin ilaçlar, alerjiler ve not alanına yazdığınız bilgiler (<b>sağlık verisi — özel nitelikli kişisel veri</b>); acil durum kişilerinin telefon numaraları; dil tercihi.</li>" +
"<li><b>Kayıp eşya etiketi kullanıcıları:</b> iletişim adı, telefon numarası, not.</li>" +
"<li><b>Tüm kullanıcılar:</b> ürün kimlik numarası ve sahip şifresi; IP adresi, ülke bilgisi, tarayıcı bilgisi; onay kayıtları (tarih-saat, onaylanan belge numarası ve revizyonu).</li></ul>" +
"<h4>3. İşleme amaçları</h4><ul>" +
"<li>Ürün üzerindeki QR kod okutulduğunda girdiğiniz bilgilerin, QR kodu okutan kişiye (ilk yardım yapan kişi, sağlık personeli veya ürünü bulan herhangi bir kişi) gösterilmesi,</li>" +
"<li>Acil durumda acil durum kişilerinize veya kayıp eşyanın sahibine ulaşılabilmesi,</li>" +
"<li>Hizmetin sunulması, bilgilerin kaydedilmesi ve güncellenmesi,</li>" +
"<li>Bilgi güvenliğinin sağlanması ve kötüye kullanımın önlenmesi,</li>" +
"<li>Hukuki yükümlülüklerin yerine getirilmesi ve onayların ispatı.</li></ul>" +
"<p class=\"acb-warn\"><b>ÖNEMLİ:</b> Hizmetin doğası gereği, QR kodu okutan <b>herkes</b> girdiğiniz bilgileri görebilir ve acil durum numaralarını arayabilir. Görünmesini istemediğiniz bir bilgiyi girmeyiniz. T.C. kimlik numarası, açık adres, banka bilgisi gibi gereksiz verileri hiçbir alana yazmayınız.</p>" +
"<h4>4. Toplama yöntemi ve hukuki sebepler</h4>" +
"<p>Verileriniz, kurulum sayfasına sizin tarafınızdan elektronik ortamda girilmesi yoluyla toplanır. Sağlık verileriniz KVKK m.6 uyarınca <b>açık rızanıza</b> dayanılarak; kimlik ve iletişim verileriniz m.5/2-c (sözleşmenin kurulması ve ifası) uyarınca; IP, tarayıcı ve onay kayıtları m.5/2-ç (hukuki yükümlülük), m.5/2-e (bir hakkın tesisi, kullanılması veya korunması) ve m.5/2-f (meşru menfaat) uyarınca işlenir.</p>" +
"<h4>5. Aktarım ve yurt dışına aktarım</h4>" +
"<p>Verileriniz, hizmetin teknik olarak sunulabilmesi için hizmet sağlayıcılarımıza aktarılır: <b>Cloudflare, Inc.</b> (ABD merkezli; verilerin saklandığı sunucu ve veritabanı hizmeti), <b>GitHub, Inc.</b> (ABD merkezli; kurulum sayfalarının barındırılması — girdiğiniz bilgiler GitHub'da saklanmaz) ve <b>jsDelivr</b> (telefon numarası doğrulama kütüphanesinin yüklendiği içerik ağı — yalnızca IP ve tarayıcı bilgisi iletilebilir). Bu hizmet sağlayıcıların sunucuları Türkiye dışında bulunabileceğinden verileriniz KVKK m.9 kapsamında yurt dışına aktarılmaktadır. Ayrıca verileriniz, talep halinde ve mevzuatın gerektirdiği ölçüde yetkili kamu kurum ve kuruluşlarına aktarılabilir.</p>" +
"<h4>6. Saklama süresi</h4>" +
"<p>Bilgileriniz hizmet devam ettiği sürece veya siz silene kadar saklanır. Bilgilerinizi istediğiniz zaman kurulum bağlantısı ve şifrenizle güncelleyebilir, alanları boşaltarak silebilir ya da tamamen silinmesini bize yazılı olarak talep edebilirsiniz. Onay kayıtları, olası uyuşmazlıklarda ispat amacıyla yasal zamanaşımı süreleri boyunca (10 yıla kadar) saklanır.</p>" +
"<h4>7. KVKK m.11 kapsamındaki haklarınız</h4>" +
"<p>Verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, KVKK m.7 çerçevesinde silinmesini veya yok edilmesini isteme, bu işlemlerin aktarılan üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme ve kanuna aykırı işleme sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme haklarına sahipsiniz.</p>" +
"<p>Başvurularınızı Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ'e uygun olarak yukarıdaki e-posta, KEP veya posta adresine iletebilirsiniz. Başvurunuz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.</p>",
        en:
"<p>Under Article 10 of the Turkish Personal Data Protection Law No. 6698 (\"KVKK\"), <b>" + VS.name + "</b> (\"Acilbi\"), as data controller, informs you about the processing of your personal data. This notice covers the Emergency Info Bracelet (Acilbi) and the Lost Item Tag (Back Me). <i>The Turkish version prevails.</i></p>" +
"<h4>1. Data controller</h4><p>" + VS.name + "<br>Address: " + VS.address + "<br>E-mail: " + VS.email + "<br>KEP: " + VS.kep + "</p>" +
"<h4>2. Data processed</h4><ul>" +
"<li><b>Bracelet users:</b> full name, birth year; blood type, chronic conditions, medications, allergies and anything you write in the note field (<b>health data — special category</b>); emergency contact phone numbers; language preference.</li>" +
"<li><b>Lost item tag users:</b> contact label, phone number, note.</li>" +
"<li><b>All users:</b> product ID and owner password; IP address, country, browser information; consent records (date-time, document number and revision accepted).</li></ul>" +
"<h4>3. Purposes</h4><ul>" +
"<li>Displaying the information you enter to the person who scans the QR code (a first-aider, medical staff or anyone who finds the product),</li>" +
"<li>Enabling contact with your emergency contacts or with the owner of a lost item,</li>" +
"<li>Providing the service, storing and updating your information,</li>" +
"<li>Ensuring information security and preventing misuse,</li>" +
"<li>Complying with legal obligations and proving consents.</li></ul>" +
"<p class=\"acb-warn\"><b>IMPORTANT:</b> By the nature of the service, <b>anyone</b> who scans the QR code can see the information you enter and call the emergency numbers. Do not enter anything you do not want to be visible. Never enter unnecessary data such as national ID numbers, home address or bank details.</p>" +
"<h4>4. Collection method and legal bases</h4>" +
"<p>Data is collected electronically when you enter it on the setup page. Health data is processed based on your <b>explicit consent</b> (KVKK Art. 6); identity and contact data for the performance of a contract (Art. 5/2-c); IP, browser and consent records for legal obligations (Art. 5/2-ç), establishment/protection of rights (Art. 5/2-e) and legitimate interest (Art. 5/2-f).</p>" +
"<h4>5. Transfers and transfers abroad</h4>" +
"<p>Data is transferred to our service providers to operate the service: <b>Cloudflare, Inc.</b> (USA; servers and database where data is stored), <b>GitHub, Inc.</b> (USA; hosting of the setup pages — the data you enter is not stored on GitHub) and <b>jsDelivr</b> (content network serving the phone validation library — only IP and browser data may be sent). As these providers may have servers outside Türkiye, your data is transferred abroad within the scope of KVKK Art. 9. Data may also be disclosed to competent public authorities where legally required.</p>" +
"<h4>6. Retention</h4>" +
"<p>Your information is kept while the service is active or until you delete it. You can update it at any time with your setup link and password, delete it by clearing the fields, or request full deletion in writing. Consent records are kept for the statutory limitation periods (up to 10 years) as evidence in case of disputes.</p>" +
"<h4>7. Your rights (KVKK Art. 11)</h4>" +
"<p>You may learn whether your data is processed and request information, learn the purpose and whether it is used accordingly, know the third parties it is transferred to in Türkiye or abroad, request correction, deletion or destruction, request that these be notified to recipients, object to adverse results from solely automated analysis, and claim compensation for damages from unlawful processing. Send requests to the e-mail, KEP or postal address above; they are answered free of charge within 30 days.</p>"
      }
    },

    AR: {
      no: "ACB-AR-01", rev: 1, date: "03.12.2026",
      title: { tr: "Açık Rıza Metni", en: "Explicit Consent Form" },
      body: {
        tr:
"<p>Aydınlatma Metni'ni (ACB-AYD-01) okuyup bilgilendirildikten sonra, özgür irademle ve konuya ilişkin bilgilendirilmiş olarak aşağıdaki hususlara <b>açık rıza</b> veriyorum:</p>" +
"<ol>" +
"<li><b>(Bileklik kullanıcıları için)</b> Kurulum sayfasına girdiğim kan grubu, kronik rahatsızlık, ilaç, alerji ve not alanındaki sağlık verilerimin (veya yasal temsilcisi olduğum / açık rızasını aldığım kişinin sağlık verilerinin), acil bir durumda yardım alınabilmesi amacıyla işlenmesine ve <b>ürün üzerindeki QR kodu okutan herkese gösterilmesine</b>,</li>" +
"<li>Girdiğim tüm kişisel verilerin (sağlık verileri dahil), verilerin saklandığı ve hizmetin sunulduğu hizmet sağlayıcıların (Cloudflare, Inc., GitHub, Inc., jsDelivr) <b>yurt dışındaki sunucularına aktarılmasına</b> ve orada saklanmasına.</li>" +
"</ol>" +
"<p>Açık rızamı dilediğim zaman, kurulum sayfasındaki bilgileri silerek veya veri sorumlusuna yazılı olarak başvurarak geri alabileceğimi biliyorum. Rızamı geri almam halinde, geri alma tarihinden itibaren ilgili veriler işlenmeyecek ve silinecektir; bu durumda hizmetin ilgili kısmının (ör. sağlık bilgilerinin gösterilmesi) sunulamayacağını kabul ediyorum.</p>",
        en:
"<p>Having read the Privacy Notice (ACB-AYD-01), I give my <b>explicit consent</b>, freely and on an informed basis, to the following: <i>(The Turkish version prevails.)</i></p>" +
"<ol>" +
"<li><b>(For bracelet users)</b> the processing of the health data I enter on the setup page (blood type, chronic conditions, medications, allergies and the note field) — or that of the person I legally represent / whose explicit consent I have obtained — for the purpose of getting help in an emergency, and its <b>display to anyone who scans the QR code</b> on the product;</li>" +
"<li>the <b>transfer abroad</b> of all personal data I enter (including health data) to the servers of the service providers that store the data and operate the service (Cloudflare, Inc., GitHub, Inc., jsDelivr), and its storage there.</li>" +
"</ol>" +
"<p>I understand that I may withdraw my consent at any time by deleting the information on the setup page or by writing to the data controller. After withdrawal the data concerned will no longer be processed and will be deleted, and I accept that the related part of the service (e.g. displaying health information) can then no longer be provided.</p>"
      }
    },

    KK: {
      no: "ACB-KK-01", rev: 1, date: "03.12.2026",
      title: { tr: "Kullanım Koşulları ve Kullanıcı Sorumluluk Beyanı", en: "Terms of Use and User Responsibility Statement" },
      body: {
        tr:
"<h4>1. Hizmetin niteliği</h4>" +
"<p>Acilbi / Back Me, kullanıcının kendi girdiği bilgileri QR kod aracılığıyla gösteren bir <b>bilgi gösterme aracıdır</b>. Tıbbi cihaz değildir; teşhis, tedavi veya tıbbi tavsiye sağlamaz; acil yardım çağırma, konum takibi veya alarm hizmeti değildir ve 112 gibi resmi acil çağrı hizmetlerinin yerine geçmez.</p>" +
"<h4>2. Bilgilerin doğruluğu ve kapsamı kullanıcının sorumluluğundadır</h4>" +
"<ul>" +
"<li>Hangi bilgileri gireceğime ben karar veririm. Girdiğim tüm bilgilerin <b>doğruluğundan, eksiksizliğinden ve güncelliğinden yalnızca ben sorumluyum</b>; bilgileri değişiklik olduğunda güncellemeyi taahhüt ederim.</li>" +
"<li>Girdiğim bilgilerin QR kodu okutan herkes tarafından görülebileceğini biliyorum ve gereğinden fazla kişisel veri girmeyeceğimi kabul ederim.</li>" +
"<li>Yanlış, eksik veya güncel olmayan bilgilerden, ya da girmeyi tercih etmediğim bilgilerden kaynaklanan sonuçlardan veri sorumlusu, mevzuatın izin verdiği ölçüde sorumlu tutulamaz.</li>" +
"</ul>" +
"<h4>3. Şifre ve ürün güvenliği</h4>" +
"<p>Sahip şifresini ve kurulum bağlantısını gizli tutmak benim sorumluluğumdadır. Şifre kartının kaybolması veya üçüncü kişilerin eline geçmesi halinde veri sorumlusunu bilgilendiririm.</p>" +
"<h4>4. Hizmetin sürekliliği</h4>" +
"<p>QR kodun okunması, sayfanın açılması ve aramaların yapılabilmesi; internet bağlantısına, okuyan kişinin cihazına ve hizmet sağlayıcıların sistemlerine bağlıdır. Hizmetin kesintisiz veya hatasız olacağı, QR kodun bir acil durumda mutlaka okunacağı ya da okuyan kişinin belirli bir şekilde davranacağı garanti edilmez. Veri sorumlusunun kast ve ağır ihmalden doğan sorumluluğu saklıdır.</p>" +
"<h4>5. Tüketici hakları ve uygulanacak hukuk</h4>" +
"<p>6502 sayılı Tüketicinin Korunması Hakkında Kanun'dan doğan haklarım saklıdır. Bu koşullara Türk hukuku uygulanır.</p>" +
"<h4>6. Değişiklikler</h4>" +
"<p>Bu metinler revize edildiğinde yeni revizyon numarası verilir ve bilgilerimi kaydetmeden veya güncellemeden önce güncel metin tekrar onayıma sunulur.</p>",
        en:
"<p><i>The Turkish version prevails.</i></p>" +
"<h4>1. Nature of the service</h4>" +
"<p>Acilbi / Back Me is an <b>information display tool</b> that shows, via a QR code, information entered by the user. It is not a medical device; it does not provide diagnosis, treatment or medical advice; it is not an emergency calling, location tracking or alarm service and does not replace official emergency services such as 112.</p>" +
"<h4>2. The user is responsible for the accuracy and scope of the information</h4>" +
"<ul>" +
"<li>I decide what information to enter. <b>I alone am responsible for the accuracy, completeness and currency</b> of everything I enter, and I undertake to update it when it changes.</li>" +
"<li>I know that anyone who scans the QR code can see the information I enter, and I agree not to enter more personal data than necessary.</li>" +
"<li>To the extent permitted by law, the data controller cannot be held liable for consequences arising from incorrect, incomplete or outdated information, or from information I chose not to enter.</li>" +
"</ul>" +
"<h4>3. Password and product security</h4>" +
"<p>I am responsible for keeping the owner password and setup link confidential, and I will notify the data controller if the password card is lost or obtained by others.</p>" +
"<h4>4. Availability</h4>" +
"<p>Scanning the QR code, opening the page and making calls depend on internet access, the scanning person's device and service providers' systems. Uninterrupted or error-free service, that the QR code will be scanned in an emergency, or that the scanning person will act in any particular way are not guaranteed. Liability for intent and gross negligence is reserved.</p>" +
"<h4>5. Consumer rights and governing law</h4>" +
"<p>My rights under Consumer Protection Law No. 6502 are reserved. Turkish law applies.</p>" +
"<h4>6. Changes</h4>" +
"<p>When these documents are revised, a new revision number is assigned and the current version is presented for my approval again before I save or update my information.</p>"
      }
    },

    UKB: {
      no: "ACB-UKB-01", rev: 1, date: "03.12.2026",
      title: { tr: "Üçüncü Kişilere İlişkin Beyan ve Taahhüt", en: "Third-Party Declaration and Undertaking" },
      body: {
        tr:
"<p>Kurulum sayfasına kendim dışındaki kişilere ait bilgi girmem halinde aşağıdakileri beyan ve taahhüt ederim:</p>" +
"<ol>" +
"<li><b>Acil durum kişileri:</b> Acil durum kişilerinin (veya kayıp eşya etiketinde kendime ait olmayan) telefon numaralarını kaydetmeden <b>önce</b> bu kişileri; numaralarının bu hizmete kaydedileceği, QR kodu okutan kişilerce aranabileceği ve yurt dışındaki sunucularda saklanacağı konusunda bilgilendirdim, Aydınlatma Metni'ni kendileriyle paylaştım ve <b>izinlerini aldım</b>.</li>" +
"<li><b>Başkası adına kayıt:</b> Bilekliği kullanacak kişi ben değilsem, bilgilerini o kişinin bilgisi ve açık rızasıyla ya da yasal temsilcisi (veli, vasi vb.) sıfatıyla giriyorum. <b>18 yaşından küçük</b> veya kısıtlı bir kişi adına kayıt yapıyorsam, onun velisi veya vasisi olduğumu ve bu metinlerdeki onayları onun adına verdiğimi beyan ederim.</li>" +
"<li>Bilgileri girilen kişi veya acil durum kişisi iznini geri alırsa, ilgili bilgileri derhal sileceğimi veya güncelleyeceğimi taahhüt ederim.</li>" +
"<li>Bu beyanların gerçeğe aykırı olması halinde, bundan doğabilecek taleplerden ve zararlardan mevzuatın izin verdiği ölçüde sorumlu olacağımı kabul ederim.</li>" +
"</ol>",
        en:
"<p>If I enter information about persons other than myself on the setup page, I declare and undertake the following: <i>(The Turkish version prevails.)</i></p>" +
"<ol>" +
"<li><b>Emergency contacts:</b> <b>Before</b> saving the phone numbers of my emergency contacts (or, on a lost item tag, a number that is not mine), I informed these persons that their numbers will be saved in this service, may be called by anyone scanning the QR code and will be stored on servers abroad, I shared the Privacy Notice with them, and <b>I obtained their permission</b>.</li>" +
"<li><b>Registering for someone else:</b> If I am not the person who will wear the bracelet, I enter their information with their knowledge and explicit consent, or as their legal representative (parent, guardian, etc.). If I register on behalf of a person <b>under 18</b> or under legal guardianship, I declare that I am their parent or guardian and give the approvals in these documents on their behalf.</li>" +
"<li>If the person whose information I entered, or an emergency contact, withdraws permission, I will delete or update the information immediately.</li>" +
"<li>If these declarations are untrue, I accept liability, to the extent permitted by law, for any resulting claims and damages.</li>" +
"</ol>"
      }
    }
  };

  // ======================================================================
  // ONAY EKRANI METİNLERİ
  // ======================================================================
  var UI = {
    tr: {
      title: "📋 Kişisel Verilerin Korunması",
      intro: KIND === "item"
        ? "Etiket bilgilerinizi girmeden önce lütfen aşağıdaki metinleri okuyup onaylayın."
        : "Bileklik bilgilerinizi girmeden önce lütfen aşağıdaki metinleri okuyup onaylayın.",
      read: "Metni oku",
      checks: {
        AYD: "<b>Aydınlatma Metni</b>'ni okudum, kişisel verilerimin işlenmesi konusunda bilgilendirildim.",
        AR: KIND === "item"
          ? "<b>Açık Rıza Metni</b> kapsamında, girdiğim bilgilerin yurt dışındaki sunuculara aktarılmasına açık rıza veriyorum."
          : "<b>Açık Rıza Metni</b> kapsamında, sağlık verilerimin işlenmesine, QR kodu okutan kişilere gösterilmesine ve yurt dışındaki sunuculara aktarılmasına açık rıza veriyorum.",
        KK: "<b>Kullanım Koşulları ve Kullanıcı Sorumluluk Beyanı</b>'nı kabul ediyorum; girdiğim bilgilerin doğruluğu ve güncelliği benim sorumluluğumdadır.",
        UKB: KIND === "item"
          ? "<b>Üçüncü Kişilere İlişkin Beyan</b>: Kaydedeceğim telefon numarası bana ait değilse, numara sahibini önceden bilgilendirdiğimi ve iznini aldığımı beyan ederim."
          : "<b>Üçüncü Kişilere İlişkin Beyan</b>: Acil durum kişilerinin numaralarını kaydetmeden önce onları bilgilendirdiğimi ve izinlerini aldığımı; başkası adına (ör. 18 yaşından küçük çocuğum) kayıt yapıyorsam yasal temsilcisi olduğumu veya açık rızasını aldığımı beyan ederim."
      },
      cont: "Onaylıyorum, Devam Et",
      need: "Devam etmek için tüm kutucukları işaretleyin.",
      close: "Kapat",
      versions: "Belge sürümleri",
      wrongPass: "Şifre yanlış",
      notFound: "Kayıt bulunamadı",
      rate: "Çok fazla deneme. Lütfen biraz bekleyin.",
      fail: "Onay kaydedilemedi. Lütfen tekrar deneyin.",
      notAccepted: "Lütfen önce onay ekranını tamamlayın (sayfayı yenileyin)."
    },
    en: {
      title: "📋 Personal Data Protection",
      intro: KIND === "item"
        ? "Before entering your tag information, please read and accept the documents below."
        : "Before entering your bracelet information, please read and accept the documents below.",
      read: "Read",
      checks: {
        AYD: "I have read the <b>Privacy Notice</b> and have been informed about the processing of my personal data.",
        AR: KIND === "item"
          ? "Under the <b>Explicit Consent Form</b>, I consent to the transfer of the information I enter to servers abroad."
          : "Under the <b>Explicit Consent Form</b>, I consent to the processing of my health data, its display to anyone who scans the QR code, and its transfer to servers abroad.",
        KK: "I accept the <b>Terms of Use and User Responsibility Statement</b>; I am responsible for the accuracy and currency of the information I enter.",
        UKB: KIND === "item"
          ? "<b>Third-Party Declaration</b>: If the phone number I save is not mine, I declare that I informed its owner and obtained their permission beforehand."
          : "<b>Third-Party Declaration</b>: I declare that I informed my emergency contacts and obtained their permission before saving their numbers, and that if I register for someone else (e.g. my child under 18) I am their legal representative or have their explicit consent."
      },
      cont: "I Accept, Continue",
      need: "Tick all boxes to continue.",
      close: "Close",
      versions: "Document versions",
      wrongPass: "Wrong password",
      notFound: "Record not found",
      rate: "Too many attempts. Please wait.",
      fail: "Consent could not be saved. Please try again.",
      notAccepted: "Please complete the consent screen first (reload the page)."
    }
  };

  var ORDER = ["AYD", "AR", "KK", "UKB"];

  function docVersion(k) { return DOCS[k].no + "/Rev." + DOCS[k].rev; }

  function guessLang() {
    try {
      var q = (new URLSearchParams(location.search).get("lang") || "").toLowerCase();
      if (q) return q === "tr" ? "tr" : "en";
    } catch (e) {}
    var al = (navigator.language || "tr").toLowerCase();
    return al.indexOf("tr") === 0 ? "tr" : "en";
  }

  var lang = guessLang();
  var accepted = false;
  var acceptedAt = "";
  var acceptedLang = lang;

  // ======================================================================
  // STİL
  // ======================================================================
  var css =
    "#acbGate{max-width:640px;margin:0 auto}" +
    "#acbGate .acb-card{background:#fff;padding:16px;border-radius:12px;box-shadow:0 2px 6px rgba(0,0,0,0.08)}" +
    "#acbGate h2{margin:0 0 6px}" +
    "#acbGate .acb-intro{font-size:14px;color:#666;margin-bottom:10px}" +
    "#acbGate .acb-langs{display:flex;gap:8px;margin-bottom:6px}" +
    "#acbGate .acb-langs button{width:auto;flex:1;margin:0;padding:8px;background:#eee;color:#111;border:1px solid #ccc}" +
    "#acbGate .acb-langs button.on{background:#111;color:#fff;border-color:#111}" +
    "#acbGate .acb-row{display:flex;gap:10px;align-items:flex-start;padding:12px 0;border-top:1px solid #eee}" +
    "#acbGate .acb-row input[type=checkbox]{width:22px;height:22px;min-width:22px;margin:2px 0 0;padding:0;accent-color:#111}" +
    "#acbGate .acb-row label{display:block;margin:0;font-size:14px;font-weight:400;color:#222;line-height:1.45}" +
    "#acbGate .acb-link{display:inline-block;margin-top:4px;font-size:13px;color:#1565c0;text-decoration:underline;cursor:pointer;background:none;border:0;padding:0;width:auto}" +
    "#acbGate .acb-go{margin-top:12px}" +
    "#acbGate .acb-need{font-size:13px;color:#888;margin-top:8px;text-align:center}" +
    "#acbGate .acb-ver{font-size:11px;color:#999;margin-top:12px;line-height:1.5}" +
    "#acbModal{position:fixed;inset:0;background:rgba(0,0,0,.55);display:none;align-items:center;justify-content:center;padding:12px;z-index:9999}" +
    "#acbModal .acb-box{background:#fff;border-radius:12px;max-width:640px;width:100%;max-height:88vh;display:flex;flex-direction:column}" +
    "#acbModal .acb-head{padding:14px 16px;border-bottom:1px solid #eee;font-weight:700}" +
    "#acbModal .acb-head small{display:block;font-weight:400;color:#888;margin-top:2px}" +
    "#acbModal .acb-body{padding:6px 16px 12px;overflow:auto;font-size:14px;line-height:1.55;color:#222}" +
    "#acbModal .acb-body h4{margin:14px 0 4px;font-size:14px}" +
    "#acbModal .acb-body ul,#acbModal .acb-body ol{padding-left:20px;margin:6px 0}" +
    "#acbModal .acb-body li{margin-bottom:4px}" +
    "#acbModal .acb-warn{background:#fff4e5;border-left:3px solid #f57c00;padding:8px 10px;border-radius:6px}" +
    "#acbModal .acb-foot{padding:10px 16px;border-top:1px solid #eee}" +
    "#acbModal .acb-foot button{margin:0}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  // ======================================================================
  // EKRAN
  // ======================================================================
  var gate = document.createElement("div");
  gate.id = "acbGate";
  var modal = document.createElement("div");
  modal.id = "acbModal";
  modal.innerHTML =
    "<div class=\"acb-box\" role=\"dialog\" aria-modal=\"true\">" +
    "<div class=\"acb-head\" id=\"acbMTitle\"></div>" +
    "<div class=\"acb-body\" id=\"acbMBody\"></div>" +
    "<div class=\"acb-foot\"><button type=\"button\" id=\"acbMClose\"></button></div></div>";

  var state = { AYD: false, AR: false, KK: false, UKB: false };

  function render() {
    var t = UI[lang];
    var rows = "";
    for (var i = 0; i < ORDER.length; i++) {
      var k = ORDER[i];
      rows +=
        "<div class=\"acb-row\">" +
        "<input type=\"checkbox\" id=\"acbC_" + k + "\"" + (state[k] ? " checked" : "") + ">" +
        "<div><label for=\"acbC_" + k + "\">" + t.checks[k] + "</label>" +
        "<button type=\"button\" class=\"acb-link\" data-doc=\"" + k + "\">" + t.read + " →</button></div></div>";
    }
    var vers = [];
    for (var j = 0; j < ORDER.length; j++) {
      var d = DOCS[ORDER[j]];
      vers.push(d.no + " Rev." + d.rev + " (" + d.date + ")");
    }
    gate.innerHTML =
      "<div class=\"acb-card\">" +
      "<div class=\"acb-langs\"><button type=\"button\" data-l=\"tr\"" + (lang === "tr" ? " class=\"on\"" : "") + ">Türkçe</button>" +
      "<button type=\"button\" data-l=\"en\"" + (lang === "en" ? " class=\"on\"" : "") + ">English</button></div>" +
      "<h2>" + t.title + "</h2>" +
      "<div class=\"acb-intro\">" + t.intro + "</div>" +
      rows +
      "<button type=\"button\" class=\"acb-go\" id=\"acbGo\">" + t.cont + "</button>" +
      "<div class=\"acb-need\" id=\"acbNeed\">" + t.need + "</div>" +
      "<div class=\"acb-ver\">" + t.versions + ": " + vers.join(" · ") + "</div>" +
      "</div>";

    for (var m = 0; m < ORDER.length; m++) {
      (function (k) {
        document.getElementById("acbC_" + k).addEventListener("change", function (e) {
          state[k] = e.target.checked;
          refreshBtn();
        });
      })(ORDER[m]);
    }
    var links = gate.querySelectorAll(".acb-link");
    for (var n = 0; n < links.length; n++) {
      links[n].addEventListener("click", function (e) { openDoc(e.currentTarget.getAttribute("data-doc")); });
    }
    var lb = gate.querySelectorAll(".acb-langs button");
    for (var p = 0; p < lb.length; p++) {
      lb[p].addEventListener("click", function (e) { lang = e.currentTarget.getAttribute("data-l"); render(); });
    }
    document.getElementById("acbGo").addEventListener("click", onContinue);
    refreshBtn();
  }

  function allChecked() {
    for (var i = 0; i < ORDER.length; i++) if (!state[ORDER[i]]) return false;
    return true;
  }

  function refreshBtn() {
    var ok = allChecked();
    var b = document.getElementById("acbGo");
    if (b) b.disabled = !ok;
    var need = document.getElementById("acbNeed");
    if (need) need.style.display = ok ? "none" : "block";
  }

  function openDoc(k) {
    var d = DOCS[k];
    var t = UI[lang];
    document.getElementById("acbMTitle").innerHTML =
      d.title[lang] + "<small>" + d.no + " · Rev." + d.rev + " · " + d.date + "</small>";
    document.getElementById("acbMBody").innerHTML = d.body[lang];
    document.getElementById("acbMBody").scrollTop = 0;
    document.getElementById("acbMClose").innerText = t.close;
    modal.style.display = "flex";
  }

  function closeDoc() { modal.style.display = "none"; }

  function onContinue() {
    if (!allChecked()) return;
    accepted = true;
    acceptedAt = new Date().toISOString();
    acceptedLang = lang;
    gate.style.display = "none";
    document.body.classList.remove("acb-locked");
    window.scrollTo(0, 0);
  }

  function mount() {
    document.body.insertBefore(gate, document.body.firstChild);
    document.body.appendChild(modal);
    document.getElementById("acbMClose").addEventListener("click", closeDoc);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeDoc(); });
    render();
  }

  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);

  // ======================================================================
  // KAYIT (Kaydet'e basıldığında, /save'den hemen önce çağrılır)
  // ======================================================================
  async function textHash() {
    try {
      var parts = [];
      for (var i = 0; i < ORDER.length; i++) {
        var d = DOCS[ORDER[i]];
        parts.push(docVersion(ORDER[i]) + "|" + d.body.tr + "|" + d.body.en);
      }
      parts.push(JSON.stringify(UI.tr.checks), JSON.stringify(UI.en.checks));
      var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(parts.join("\n")));
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
    } catch (e) { return ""; }
  }

  async function submit(id, ownerPass, pageLang) {
    var t = UI[pageLang === "tr" ? "tr" : (pageLang ? "en" : lang)];
    if (!accepted) return t.notAccepted;
    var docs = {}, checks = {};
    for (var i = 0; i < ORDER.length; i++) { docs[ORDER[i]] = docVersion(ORDER[i]); checks[ORDER[i]] = true; }
    try {
      var res = await fetch("https://acilbi.net/consent?id=" + encodeURIComponent(id), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ownerPass: ownerPass, kind: KIND, lang: acceptedLang,
          docs: docs, checks: checks, acceptedAt: acceptedAt, textHash: await textHash()
        })
      });
      if (res.ok) return null;
      if (res.status === 403) return t.wrongPass;
      if (res.status === 404) return t.notFound;
      if (res.status === 429) return t.rate;
      return t.fail;
    } catch (e) {
      return t.fail;
    }
  }

  window.AcilbiConsent = {
    isAccepted: function () { return accepted; },
    submit: submit,
    versions: function () { var o = {}; for (var i = 0; i < ORDER.length; i++) o[ORDER[i]] = docVersion(ORDER[i]); return o; }
  };
})();
