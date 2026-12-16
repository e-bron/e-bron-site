import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";
import { legal } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Məxfilik siyasəti",
  description: "E-Bron sayt və mobil tətbiqində fərdi məlumatların necə toplandığı, istifadə edildiyi və qorunduğu.",
  alternates: { canonical: "/mexfilik", languages: { az: "/mexfilik", en: "/privacy" } },
};

const mail = <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a>;

const sections: LegalSection[] = [
  {
    id: "umumi",
    title: "Ümumi məlumat",
    body: (
      <>
        <p>
          Bu siyasət <b>e-bron.az</b> saytına və iOS və Android üçün <b>E-Bron</b> mobil tətbiqinə (birlikdə — “Xidmət”)
          aiddir. Xidməti {legal.operator} (“biz”) idarə edir və fərdi məlumatlarınızın nəzarətçisidir.
        </p>
        <p>
          Fərdi məlumatları Azərbaycan Respublikasının “Fərdi məlumatlar haqqında” Qanununa uyğun emal edirik. Xidmətdən
          istifadə etməklə bu siyasətdə təsvir olunan emala razılıq verirsiniz.
        </p>
      </>
    ),
  },
  {
    id: "topladigimiz-melumatlar",
    title: "Topladığımız məlumatlar",
    body: (
      <>
        <h3>Müştərilər</h3>
        <ul>
          <li>
            <b>Hesab məlumatları:</b> ad, telefon nömrəsi, istəyə bağlı olaraq e-poçt ünvanı və profil şəkli.
          </li>
          <li>
            <b>Rezervasiyalar:</b> seçdiyiniz salon, usta, xidmət, tarix və saat, qeydləriniz, ləğv və dəyişikliklər.
          </li>
          <li>
            <b>Rəylər:</b> salonlara verdiyiniz reytinq və şərhlər.
          </li>
          <li>
            <b>Məkan:</b> yalnız icazə verdikdə — yaxınlıqdakı salonları göstərmək üçün (bax: bölmə 5).
          </li>
        </ul>
        <h3>Bizneslər (bərbərxana və salonlar)</h3>
        <ul>
          <li>Biznesin adı, növü, ünvanı və xəritədəki yeri, iş saatları, xidmətlər, qiymətlər və şəkillər.</li>
          <li>Əlaqə şəxsinin adı, telefon nömrəsi və e-poçtu; ustaların adları və iş qrafiki.</li>
          <li>
            Ödənişli tariflər üçün ödəniş məlumatları. Ödənişlər lisenziyalı ödəniş təminatçısı vasitəsilə emal olunur;
            kart nömrələrini biz saxlamırıq.
          </li>
        </ul>
        <h3>Avtomatik toplanan məlumatlar</h3>
        <ul>
          <li>Cihaz modeli, əməliyyat sistemi, tətbiq versiyası, dil və IP ünvanı.</li>
          <li>Bildiriş göndərmək üçün cihaz identifikatoru (push token).</li>
          <li>Tətbiqin işləməsi və xəta hesabatları (məsələn, çökmə qeydləri).</li>
        </ul>
      </>
    ),
  },
  {
    id: "istifade",
    title: "Məlumatlardan necə istifadə edirik",
    body: (
      <>
        <ul>
          <li>Hesabınızı yaratmaq və telefon nömrənizi təsdiqləmək.</li>
          <li>Rezervasiyanı salona ötürmək, təsdiq, xatırlatma və dəyişiklik bildirişləri göndərmək (SMS və push).</li>
          <li>Yaxınlıqdakı salonları və boş vaxtları göstərmək.</li>
          <li>Bizneslərə rezervasiya, təqvim və müştəri idarəçiliyi alətləri təqdim etmək.</li>
          <li>Dəstək sorğularına cavab vermək.</li>
          <li>Xidmətin təhlükəsizliyini qorumaq, sui-istifadə və fırıldaqçılığın qarşısını almaq.</li>
          <li>Ümumiləşdirilmiş statistika ilə Xidməti təkmilləşdirmək.</li>
          <li>Qanunla müəyyən edilmiş öhdəlikləri yerinə yetirmək.</li>
        </ul>
        <p>
          Məlumatları sizin razılığınız, sizinlə bağlanmış müqavilənin (istifadə şərtlərinin) icrası, qanuni marağımız
          və ya qanuni öhdəliklərimiz əsasında emal edirik.
        </p>
      </>
    ),
  },
  {
    id: "paylasma",
    title: "Məlumatları kimlərlə paylaşırıq",
    body: (
      <>
        <p>
          <b>Fərdi məlumatlarınızı satmırıq</b> və reklam məqsədilə başqa şirkətlərin tətbiq və saytlarında sizi
          izləmirik.
        </p>
        <ul>
          <li>
            <b>Rezervasiya etdiyiniz salon</b> — adınızı, telefon nömrənizi, rezervasiya detallarını və qeydinizi görür.
          </li>
          <li>
            <b>Xidmət təminatçıları</b> — server və verilənlər bazası, SMS göndərişi, push bildirişləri (Apple və Google),
            xəritə, xəta izləmə və ödəniş xidmətləri. Onlar məlumatları yalnız bizim adımıza və bizim göstərişlərimizlə
            emal edir.
          </li>
          <li>
            <b>Dövlət orqanları</b> — yalnız qanunla tələb olunduqda.
          </li>
          <li>
            <b>Biznesin keçidi</b> — birləşmə və ya satış halında, eyni məxfilik öhdəlikləri ilə.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "mekan",
    title: "Məkan məlumatı",
    body: (
      <>
        <p>
          Məkanınızdan yalnız icazə verdikdə və yalnız tətbiq açıq olarkən, yaxınlıqdakı salonları göstərmək üçün
          istifadə edirik. Məkan tarixçənizi saxlamırıq.
        </p>
        <p>İcazəni istənilən vaxt cihazınızın ayarlarından ləğv edə bilərsiniz; Xidmət bundan sonra da işləyir.</p>
      </>
    ),
  },
  {
    id: "saxlama",
    title: "Saxlama müddəti",
    body: (
      <ul>
        <li>Hesab məlumatları hesabınız aktiv olduğu müddətdə saxlanılır.</li>
        <li>Hesab silindikdən sonra məlumatlar 30 gün ərzində silinir və ya anonimləşdirilir.</li>
        <li>Ehtiyat nüsxələrdən məlumatlar 90 gün ərzində tamamilə silinir.</li>
        <li>
          Ödəniş və hesab-faktura qeydləri vergi və mühasibat qanunvericiliyinin tələb etdiyi müddət ərzində saxlanılır.
        </li>
      </ul>
    ),
  },
  {
    id: "tehlukesizlik",
    title: "Təhlükəsizlik",
    body: (
      <p>
        Məlumatlar ötürülərkən şifrələnir (TLS), serverlərə giriş məhdudlaşdırılır və yalnız işi üçün lazım olan
        əməkdaşlara verilir. Heç bir sistem tam təhlükəsiz olmasa da, məlumatlarınızı qorumaq üçün ağlabatan texniki və
        təşkilati tədbirlər görürük.
      </p>
    ),
  },
  {
    id: "huquqlariniz",
    title: "Hüquqlarınız",
    body: (
      <>
        <p>Siz aşağıdakı hüquqlara maliksiniz:</p>
        <ul>
          <li>Haqqınızda saxlanılan məlumatlarla tanış olmaq və onların surətini almaq;</li>
          <li>Səhv və ya natamam məlumatların düzəldilməsini tələb etmək;</li>
          <li>Məlumatlarınızın silinməsini tələb etmək;</li>
          <li>Verdiyiniz razılığı geri götürmək və emala etiraz etmək;</li>
          <li>Marketinq bildirişlərindən imtina etmək.</li>
        </ul>
        <p>
          Sorğunu tətbiqdəki ayarlardan və ya {mail} ünvanına yazaraq göndərə bilərsiniz. Sorğulara qanunla müəyyən
          edilmiş müddətdə, adətən 30 gün ərzində cavab veririk.
        </p>
      </>
    ),
  },
  {
    id: "hesabin-silinmesi",
    title: "Hesabın silinməsi",
    body: (
      <>
        <p>Hesabınızı və ona bağlı məlumatları istənilən vaxt silə bilərsiniz:</p>
        <ol>
          <li>
            <b>Tətbiqdə:</b> Profil → Ayarlar → Hesabı sil.
          </li>
          <li>
            <b>E-poçtla:</b> hesabınıza bağlı telefon nömrəsini göstərərək {mail} ünvanına “Hesabın silinməsi” mövzulu
            məktub göndərin.
          </li>
        </ol>
        <p>
          Hesab silindikdə profiliniz, rezervasiya tarixçəniz, rəyləriniz və cihaz identifikatorlarınız silinir. Qanunla
          saxlanılması tələb olunan qeydlər (məsələn, ödəniş sənədləri) yalnız həmin müddət bitənədək saxlanılır. Biznes
          hesabının silinməsi üçün {mail} ünvanına müraciət edin.
        </p>
      </>
    ),
  },
  {
    id: "usaqlar",
    title: "Uşaqlar",
    body: (
      <p>
        Xidmət {legal.minAge} yaşından kiçik şəxslər üçün nəzərdə tutulmayıb və biz bilərəkdən onlardan məlumat toplamırıq.
        Belə məlumatın toplandığını aşkar etsək, onu silirik.
      </p>
    ),
  },
  {
    id: "beynelxalq-oturme",
    title: "Məlumatların xaricə ötürülməsi",
    body: (
      <p>
        Bəzi xidmət təminatçılarımızın serverləri Azərbaycandan kənarda yerləşə bilər. Belə hallarda məlumatların
        qanunvericiliyə uyğun və bu siyasətdəki səviyyədə qorunmasını təmin edirik.
      </p>
    ),
  },
  {
    id: "sayt",
    title: "Sayt və kukilər",
    body: (
      <p>
        e-bron.az reklam kukiləri istifadə etmir. Brauzerinizdə yalnız saytın işləməsi üçün lazım olan seçimlər (məsələn,
        açıq/tünd rejim) saxlanılır. Xəritə göstərilərkən xəritə plitələri xəritə təminatçısının serverlərindən yüklənir
        və bu zaman IP ünvanınız həmin təminatçıya ötürülür.
      </p>
    ),
  },
  {
    id: "deyisiklikler",
    title: "Siyasətdə dəyişikliklər",
    body: (
      <p>
        Bu siyasəti vaxtaşırı yeniləyə bilərik. Əhəmiyyətli dəyişikliklər barədə tətbiqdə və ya e-poçtla əvvəlcədən
        məlumat veririk. Səhifənin yuxarısındakı tarix son yenilənmə tarixidir.
      </p>
    ),
  },
  {
    id: "elaqe",
    title: "Əlaqə",
    body: (
      <p>
        Məxfiliklə bağlı suallarınız üçün: {mail}, {legal.address}. İngiliscə versiya: <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
];

export default function PrivacyAzPage() {
  return (
    <LegalPage
      lang="az"
      eyebrow="Hüquqi məlumat"
      title="Məxfilik siyasəti"
      updated={`Son yenilənmə: ${legal.updatedAz}`}
      intro={
        <p>
          E-Bron-a etibar etdiyiniz üçün təşəkkür edirik. Bu səhifədə sayt və mobil tətbiqdə hansı məlumatları
          topladığımızı, nə üçün istifadə etdiyimizi və onları necə idarə edə biləcəyinizi sadə dillə izah edirik.
        </p>
      }
      sections={sections}
      tocLabel="Mündəricat"
      alternate={{ href: "/privacy", label: "English" }}
    />
  );
}
