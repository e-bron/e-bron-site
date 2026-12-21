import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";
import { legal } from "@/lib/legal";

export const metadata: Metadata = {
  title: "İstifadə şərtləri",
  description: "E-Bron tətbiqindən istifadə şərtləri: hesablar, rezervasiyalar, mesajlaşma, rəylər və məsuliyyət.",
  alternates: { canonical: "/sertler" },
};

const mail = <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a>;

const sections: LegalSection[] = [
  {
    id: "e-bron-nedir",
    title: "E-Bron nədir",
    body: (
      <p>
        E-Bron müştəriləri müstəqil ustalar və salonlarla əlaqələndirən platformadır — görüş sifariş etmək, ünsiyyət
        qurmaq və rəy yazmaq üçün. Ustalar müstəqil xidmət təminatçılarıdır; E-Bron özü gözəllik və ya baxım xidmətləri
        göstərmir və sizinlə usta arasındakı xidmət razılaşmasının tərəfi deyil.
      </p>
    ),
  },
  {
    id: "hesablar",
    title: "Hesablar",
    body: (
      <p>
        Dəqiq məlumat verməli və şifrənizi gizli saxlamalısınız. Hesabınızdakı fəaliyyətə görə siz məsuliyyət
        daşıyırsınız. Başqa şəxsi təqlid etmək və ya icazəsiz başqası üçün hesab yaratmaq olmaz. Usta hesabları
        rezervasiya qəbul etməzdən əvvəl E-Bron tərəfindən yoxlanılır və təsdiqlənir.
      </p>
    ),
  },
  {
    id: "rezervasiyalar",
    title: "Rezervasiyalar",
    body: (
      <p>
        Rezervasiya usta qəbul edənə qədər sorğu sayılır. Qəbul edildikdən sonra həm müştərinin, həm də ustanın görüşə
        əməl etməsi gözlənilir. İstənilən tərəf görüş vaxtından əvvəl Tətbiq vasitəsilə ləğv edə bilər; təkrarlanan
        gəlməmə halları və ya son anda ləğvlər hesab məhdudiyyətlərinə səbəb ola bilər. Xidmətlərin ödənişi birbaşa
        ustaya və ya salona edilir; E-Bron Tətbiqdə ödəniş emal etmir.
      </p>
    ),
  },
  {
    id: "mesajlasma",
    title: "Mesajlaşma",
    body: (
      <p>
        Tətbiqdaxili söhbət rezervasiya və xidmətlərlə bağlı ünsiyyət üçündür. Ondan təqib, spam, qanunsuz məzmun
        göndərmək və ya başqalarının hüquqlarını pozan məzmun paylaşmaq üçün istifadə etməyin. Təhlükəsizlik,
        mübahisələrin həlli və ya qanuni tələblər üçün zəruri olduqda mesajları nəzərdən keçirə və funksiyadan
        sui-istifadə edən hesabları dayandıra bilərik.
      </p>
    ),
  },
  {
    id: "promo-kodlar",
    title: "Promo kodlar",
    body: (
      <p>
        Promo kodlar hər müştəri üçün birdəfəlikdir, başqasına ötürülə bilməz və istənilən vaxt dəyişdirilə və ya ləğv
        edilə bilər. Endirimlər serverlərimiz tərəfindən tətbiq olunur; qiyməti manipulyasiya etmək cəhdi ilkin qiymətlə
        nəticələnir.
      </p>
    ),
  },
  {
    id: "reyler-ve-mezmun",
    title: "Rəylər və məzmun",
    body: (
      <p>
        Rəylər real təcrübənizi əks etdirməlidir. Ustalar yüklədikləri şəkillər, xidmət siyahıları və digər məzmuna görə
        məsuliyyət daşıyır və onlardan istifadə hüququna malik olmalıdır. Yanıldıcı, təhqiredici, qanunsuz və ya bu
        Şərtləri pozan məzmunu silə bilərik.
      </p>
    ),
  },
  {
    id: "qadagan-olunan-davranis",
    title: "Qadağan olunan davranış",
    body: (
      <p>
        Tətbiqdən başqalarını təqib etmək, aldatmaq və ya zərər vermək; qanunsuz və ya hüquq pozan məzmun yükləmək;
        Tətbiqin işinə müdaxilə etmək; təhlükəsizlik və ya giriş nəzarətlərindən yan keçməyə cəhd etmək üçün istifadə
        etməyin.
      </p>
    ),
  },
  {
    id: "sifir-dozumluluk",
    title: "Uyğunsuz məzmuna və sui-istifadəyə qarşı sıfır dözümlülük",
    body: (
      <>
        <p>
          Mesajlarda, rəylərdə, şəkillərdə, adlarda və profil şəkillərində uyğunsuz məzmuna və sui-istifadəyə — nifrət
          nitqi, hədə, təqib, seksual məzmun, spam və fırıldaq daxil olmaqla — heç bir dözümlülük yoxdur.
        </p>
        <ul>
          <li>
            <b>Şikayət:</b> mesajdan (üzərinə uzun basın), rəydən, portfolio şəklindən və ya istifadəçidən (söhbət
            menyusu və ya bayraq işarəsi) Tətbiqin içindən şikayət edə bilərsiniz.
          </li>
          <li>
            <b>Bloklama:</b> istifadəçini söhbət menyusundan bloklaya bilərsiniz. Bundan sonra bir-birinizə mesaj yaza
            bilməzsiniz. İstədiyiniz vaxt blokdan çıxara bilərsiniz.
          </li>
          <li>
            Komandamız şikayətləri 24 saat ərzində yoxlayır, bu Şərtləri pozan məzmunu silir və məsul hesabları
            dayandırır və ya bağlayır.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "mesuliyyet",
    title: "Məsuliyyət",
    body: (
      <p>
        Tətbiq “olduğu kimi” təqdim olunur. Qanunun icazə verdiyi həddə E-Bron ustaların göstərdiyi xidmətlərin
        keyfiyyətinə, buraxılmış və ya ləğv edilmiş görüşlərə, habelə Tətbiqdən istifadədən yaranan dolayı və ya nəticə
        etibarilə itkilərə görə məsuliyyət daşımır.
      </p>
    ),
  },
  {
    id: "xitam",
    title: "Xitam",
    body: (
      <p>
        Bu Şərtləri pozan hesabları dayandıra və ya bağlaya bilərik. Hesabınızı istənilən vaxt Profil → Parametrlər →
        Hesabı sil bölməsindən silə bilərsiniz.
      </p>
    ),
  },
  {
    id: "deyisiklikler",
    title: "Dəyişikliklər",
    body: (
      <p>
        Bu Şərtləri yeniləyə bilərik. Əhəmiyyətli dəyişikliklər Tətbiqdə elan olunacaq. Dəyişiklikdən sonra istifadəni
        davam etdirmək yenilənmiş Şərtləri qəbul etdiyiniz deməkdir.
      </p>
    ),
  },
  {
    id: "tetbiq-olunan-qanun",
    title: "Tətbiq olunan qanun",
    body: <p>Bu Şərtlər Azərbaycan Respublikasının qanunları ilə tənzimlənir.</p>,
  },
  {
    id: "elaqe",
    title: "Əlaqə",
    body: (
      <p>
        {mail}. Fərdi məlumatların emalı barədə: <Link href="/mexfilik">Məxfilik siyasəti</Link>.
      </p>
    ),
  },
];

export default function TermsAzPage() {
  return (
    <LegalPage
      lang="az"
      eyebrow="Hüquqi məlumat"
      title="İstifadə şərtləri"
      updated={`Son yenilənmə: ${legal.termsUpdatedAz}`}
      intro={
        <p>
          E-Bron-dan (“Tətbiq”) istifadə etməklə bu İstifadə Şərtlərini qəbul edirsiniz. Razı deyilsinizsə, zəhmət
          olmasa Tətbiqdən istifadə etməyin.
        </p>
      }
      sections={sections}
      tocLabel="Mündəricat"
      alternate={{ href: "/mexfilik", label: "Məxfilik siyasəti", hrefLang: "az" }}
    />
  );
}
