import { Product } from './types';

export const CATEGORIES = [
  { id: 'all', label: "Barcha jihozlar" },
  { id: 'mcb', label: "Avtomatik o'chirgichlar (MCB & MCCB)" },
  { id: 'protection', label: "Himoya jihozlari (RCCB, RCBO, SPD, Saqlagichlar)" },
  { id: 'automatic', label: "Avtomatika va ATS kontaktorlari" }
];

export const PRODUCTS: Product[] = [
  {
    id: 'mutai-cmtb1-125-c25',
    name: "MUTAI CMTB1-125 3P C25 Avtomatik o'chirgich",
    category: 'mcb',
    price: 0,
    rating: 4.9,
    reviewsCount: 142,
    amps: "25A",
    volts: "400V~",
    poles: "3P (Uch qutbli)",
    description: "Sanoat va uch fazali tarmoqlarni qisqa tutashuv va quvvat yuklamalaridan o'ta samarali himoya qiluvchi uch qutbli avtomatik o'chirgich.",
    features: [
      "Nominal uzish tezligi o'ta kritik darajada yuqori",
      "Maksimal qisqa tutashuv oqimiga chidamliligi (Icu): 10kA",
      "DIN-reykaga oson va mustahkam montaj qilinadigan universal klemenslar",
      "Xalqaro sanoat standartlariga (IEC/EN 60947-2) to'liq javob beradi"
    ],
    stock: 120,
    isPopular: true,
    image: 'mutai-cmtb1-125-c25'
  },
  {
    id: 'mutai-mel18-rccb',
    name: "MUTAI MEL18 2P 63A RCCB Tizimi",
    category: 'protection',
    price: 0,
    rating: 5.0,
    reviewsCount: 88,
    amps: "63A",
    volts: "240V~",
    poles: "2P (Ikki qutbli / L + N)",
    description: "Inson hayotiga xavf tug'diruvchi kichik sizib o'tish toklari yoki tarmoqdagi qisqa tutashuv paytida elektr energiyasini darhol o'chiruvchi qutqaruvchi moslama.",
    features: [
      "Nozik sizib o'tish toki sezgirligi (IΔn): 30mA (0.03A)",
      "Har oylik tekshirish va profilaktika uchun qulay qizil 'T' (Test) tugmasi",
      "Nominal mexanik uzilish oqimi chidamliligi (Im = 630A)",
      "Yuqori darajadagi dielektrik izolyatsiya va ishonchli kontaktlar"
    ],
    stock: 85,
    isPopular: false,
    image: 'mutai-mel18-rccb'
  },
  {
    id: 'mutai-cmtb1-63-2p',
    name: "MUTAI CMTB1-63 2P C63 Avtomatik o'chirgich",
    category: 'mcb',
    price: 0,
    rating: 4.8,
    reviewsCount: 56,
    amps: "63A",
    volts: "400V~",
    poles: "2P (Ikki qutbli)",
    description: "Kuchaytirilgan ikki qutbli avtomatik o'chirgich. Ko'p tarmoqli maishiy yoki sanoat asbob-uskunalarini ortiqcha yuklanishlardan himoyalovchi ishonchli yechim.",
    features: [
      "Nominal tok kuchi: C63 (63 Amper)",
      "Qisqa tutashuv jarayonini tezda aniqlash va uzish kuchi: 6000A (6kA)",
      "IEC/EN60898-1 standarti asosida sertifikatlangan orginal bino korpusi",
      "Yonmaydigan yuqori termoplastik polimer qattiq korpus dizayni"
    ],
    stock: 150,
    isPopular: true,
    image: 'mutai-cmtb1-63-2p'
  },
  {
    id: 'mutai-cmtb5le-63-rcbo',
    name: "MUTAI CMTB5LE-63 2P C16 RCBO Differensial avtomat",
    category: 'protection',
    price: 0,
    rating: 4.9,
    reviewsCount: 110,
    amps: "16A",
    volts: "230V~",
    poles: "2P (Ikki qutbli / N + 1P)",
    description: "Eng ilg'or integrallashgan diferensial avtomat (RCBO). Tarmoqdagi quvvat yuklamasi va insonlarni tok urishidan bir vaqtda to'liq muhofaza qiladi.",
    features: [
      "Nominal tok kuchi: C16 (16 Amper), ideal maishiy va ofis jihozlari uchun",
      "Favqulodda vaziyatda tezkor ishlash tezligi: t <= 0.1s",
      "Ko'zguda ko'rinadigan qizil (R) xavf ko'rsatkichi va T (Test) sinov tugmasi",
      "Kompakt dizayn: an'anaviy modullardan kamroq joy egallaydi"
    ],
    stock: 200,
    isPopular: false,
    image: 'mutai-cmtb5le-63-rcbo'
  },
  {
    id: 'mutai-automatic-ats',
    name: "MUTAI Dual Power Avtomatik Transfer Kaliti (ATS)",
    category: 'automatic',
    price: 0,
    rating: 4.95,
    reviewsCount: 75,
    amps: "63A - 125A gacha",
    volts: "450V~",
    poles: "Ikki tomonlama (Normal / Rezerv)",
    description: "Asosiy elektr tarmog'i uzilganda yuklamani generator, UPS yoki quyosh paneli kuchiga avtomatik yoki qo'lda bir zumda o'tkazib beruvchi aqlli ATS qurilmasi.",
    features: [
      "Ikki rejimli boshqaruv: to'liq Avtomatlashtirilgan yoki qo'lda (Manual) o'tkazish",
      "Old panelda joylashgan rangli yorug'lik ko'rsatgichlari (Un Non, Ur Ron)",
      "Ergonomik qulay burash dastalari orqali ishonchli test qilish",
      "Yuqori tezlikdagi sinxron o'tish kuchi tufayli tarmoq uzilishi sezilmaydi"
    ],
    stock: 35,
    isPopular: true,
    image: 'mutai-automatic-ats'
  },
  {
    id: 'mutai-cjx2-contactor',
    name: "MUTAI CJX2 AC Magnit Kontaktorlari",
    category: 'automatic',
    price: 0,
    rating: 4.9,
    reviewsCount: 210,
    amps: "65A - 95A gacha",
    volts: "AC 380V/400V",
    poles: "3 Kutbli kuch kontaktlari + 1NO/1NC",
    description: "Og'ir yuklama ostidagi sanoat dvigatellarini, generatorlarni va murakkab asbob-uskunalarni masofadan mas'uliyatli boshqarish uchun sifatli magnit kontaktori.",
    features: [
      "CJX2 9511 va CJX2 6511 seriyalari, bardoshli va qattiq quyma korpus",
      "O'ta chidamli mis metall pichoq-kontaktorlari va ishonchli prujinalar",
      "Yordamchi kontakt tizimi: 21 NC / 13 NO qo'shimcha ulanish bloki",
      "Masofadan boshqarish datchiklari va relelariga oson ulanish qobiliyati"
    ],
    stock: 90,
    isPopular: true,
    image: 'mutai-cjx2-contactor'
  },
  {
    id: 'mutai-rt18-32x-fuse',
    name: "MUTAI RT18-32X Eriydigan Saqlagich Uyasi (Fuse Holder)",
    category: 'protection',
    price: 0,
    rating: 4.8,
    reviewsCount: 134,
    amps: "Maksimal 32A",
    volts: "DC 1000V / AC 500V",
    poles: "1P (10x38 mm)",
    description: "Quyosh energetikasi tarmoqlari va PV panellarini yuqori doimiy tok yuklamalaridan va qisqa tutashuvlardan professional saqlovchi eriydigan uya.",
    features: [
      "Quyosh stansiyalari tizimlari uchun DC 1000V o'ta barqaror kuchlanish chegarasi",
      "Uyaning o'rtasida joylashgan ko'rinuvchi rangli neon indikator datchigi",
      "10x38 mm standart eriydigan saqlagich o'zaklariga to'liq mos",
      "Ichki eriydigan elementni kiygizish va chiqarish o'ta qulay tortiladigan dizayn"
    ],
    stock: 350,
    isPopular: false,
    image: 'mutai-rt18-32x-fuse'
  },
  {
    id: 'mutai-cmt20-dc-spd',
    name: "MUTAI Surge Protective Device PV (CMT-20 DC SPD)",
    category: 'protection',
    price: 0,
    rating: 5.0,
    reviewsCount: 41,
    amps: "Imax: 20kA, In: 10kA",
    volts: "Uc: DC 1000V",
    poles: "2P (Solar DC / T2)",
    description: "Fotoelektrik quyosh panellari stansiyalari (PV) va murakkab invertorlarni chaqmoq urishi paytidagi o'ta yuqori kuchlanish to'lqinlaridan mukammal asrovchi SPD datchigi.",
    features: [
      "Quyosh invertorini kutilmagan tok zarbasidan to'liq asraydi (T2 sinfi)",
      "Rangli mexanik bildirgich ko'rsatkichi (Yashil - normal, Qizil - unumdorlik tugadi)",
      "Tez almashtiriladigan kartrijli struktura - kabelni yechmasdan moduli yangilanadi",
      "O'ta tezkor ishlash harakati evaziga nozik quyosh jihozlarini saqlab qoladi"
    ],
    stock: 75,
    isPopular: true,
    image: 'mutai-cmt20-dc-spd'
  },
  {
    id: 'mutai-cmtm1-1250-mccb',
    name: "MUTAI CMTM1-1250/3300 Kuchli Sanoat MCCB Avtomati",
    category: 'mcb',
    price: 0,
    rating: 4.75,
    reviewsCount: 92,
    amps: "1000A gacha",
    volts: "400V~ / Ui 1000V",
    poles: "3P (Quymali qutb / MCCB)",
    description: "Katta zavod va korxonalarning tarqatish panellari, yirik motorli karkaslar va transformator liniyalarining bosh kirish nuqtalarini himoya qiluvchi kuchli sanoat avtomati.",
    features: [
      "Nominal quvvat kuchi: 1000 Ampergacha o'rnatilgan sozlanuvchan tok",
      "Foydalanish xavfsizligi darajasi: Uimp = 12kV nominal impuls kuchlanishi",
      "Maksimal qisqa tutashuvni bartaraf etish quvvati (Icu): 100kA",
      "Mustahkam izolyatsion quyma korpusi og'ir atmosfera sharoitlariga bardoshli"
    ],
    stock: 18,
    isPopular: false,
    image: 'mutai-cmtm1-1250-mccb'
  },
  {
    id: 'mutai-cmtq4-heavy-ats',
    name: "MUTAI CMTQ4 Sanoat Quvvatli ATS Avtomati",
    category: 'automatic',
    price: 0,
    rating: 5.0,
    reviewsCount: 64,
    amps: "400A - 1600A gacha",
    volts: "Ue: 400V~",
    poles: "4P (To'rt qutbli)",
    description: "Yirik ishlab chiqarish sexlari va muhim korxonalar uchun mo'ljallangan ulkan avtomatik zaxiraga o'tkazgich kalit tizimi (Dual-Power Heavy ATS).",
    features: [
      "Katta quvvatlar uchun maxsus yig'ilgan og'ir sanoat metall va polimer shassi",
      "Fazalar va neytralni to'liq sinxron almashtiruvchi 4 qutbli barqaror pichoqlar",
      "Favqulodda vaziyatda qo'lda tez almashtirish imkonini beruvchi uzun metall dasta dastagi",
      "Sanoat darajasidagi elektr toki yuqori turg'unligi va ishonchli boshqaruv"
    ],
    stock: 12,
    isPopular: true,
    image: 'mutai-cmtq4-heavy-ats'
  }
];

export const formatPrice = (price: number): string => {
  return "Kelishilgan narxda";
};

