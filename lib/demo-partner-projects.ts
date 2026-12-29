import { supportedLanguages, type Language } from './language'
import type { LocalizedText, PortfolioPartner } from './portfolio'
import { websiteText } from './website-text'
import { westfalenHelpPartner } from './westfalen-help-project'

const movedDemoSlugs = new Set(['awd-shop', 'al-salam'])
const movedDemoUrlPattern = /^https?:\/\/(?:v0-luxury-street-chic-website|v0-donation-website-for-al-salam)\.vercel\.app(?:\/|$)/i

export function isMovedDemoProject(slug: string | null | undefined, url: string | null | undefined): boolean {
  return Boolean((slug && movedDemoSlugs.has(slug)) || (url && movedDemoUrlPattern.test(url.trim())))
}

export interface DemoPartnerSectionCopy {
  heading: string
  description: string
  collaborationLabel: string
}

export interface DemoPartnerProject {
  id: string
  title: LocalizedText
  description: LocalizedText
  badge: LocalizedText
  url: string
  tags: string[]
  image: string
  alt: string
  partner?: PortfolioPartner | null
}

export const demoPartnerSectionCopy: Record<Language, DemoPartnerSectionCopy> = {
  de: {
    heading: 'Aktuelle Demo-Sites & Partner',
    description: 'Laufende Demo-Websites, Seiten im Aufbau sowie Partner-Agenturen, mit denen ich gemeinsam Projekte ausarbeite und Creator manage.',
    collaborationLabel: 'In Zusammenarbeit mit',
  },
  en: {
    heading: 'Current Demo Sites & Partners',
    description: 'Active demo websites, sites in progress and partner agencies I collaborate with on client projects and creator management.',
    collaborationLabel: 'In collaboration with',
  },
  fr: {
    heading: 'Sites démo actuels & partenaires',
    description: 'Sites démo en cours, projets en construction et agences partenaires avec lesquelles je développe des projets et gère des créateurs.',
    collaborationLabel: 'En collaboration avec',
  },
  ar: {
    heading: 'مواقع تجريبية حالية وشركاء',
    description: 'مواقع تجريبية قيد التطوير وصفحات قيد الإنشاء ووكالات شريكة أعمل معها على تنفيذ المشاريع وإدارة صناع المحتوى.',
    collaborationLabel: 'بالتعاون مع',
  },
  th: {
    heading: 'เว็บไซต์เดโมปัจจุบันและพาร์ตเนอร์',
    description: 'เว็บไซต์เดโมที่กำลังพัฒนา เว็บไซต์ระหว่างจัดทำ และเอเจนซี่พาร์ตเนอร์ที่ร่วมกันพัฒนาโปรเจกต์และดูแลครีเอเตอร์',
    collaborationLabel: 'ร่วมมือกับ',
  },
  hi: {
    heading: 'वर्तमान डेमो साइट्स और पार्टनर',
    description: 'प्रगति पर डेमो वेबसाइट्स, निर्माणाधीन साइट्स और पार्टनर एजेंसियां जिनके साथ मैं प्रोजेक्ट्स तैयार करता हूँ और क्रिएटर्स का प्रबंधन करता हूँ।',
    collaborationLabel: 'सहयोग:',
  },
  tr: {
    heading: 'Güncel Demo Siteler & İş Ortakları',
    description: 'Geliştirme aşamasındaki demo web siteleri, yapım aşamasındaki sayfalar ve birlikte proje geliştirip içerik üreticisi yönettiğim iş ortağı ajanslar.',
    collaborationLabel: 'İş birliğiyle:',
  },
  sq: {
    heading: 'Faqe demo aktuale & partnerë',
    description: 'Faqe demo në zhvillim, sajte në ndërtim dhe agjenci partnere me të cilat realizoj projekte dhe menaxhoj krijues.',
    collaborationLabel: 'Në bashkëpunim me',
  },
  ru: {
    heading: 'Текущие демо-сайты и партнёры',
    description: 'Актуальные демо-сайты в разработке, проекты в процессе запуска и партнёрские агентства, с которыми я совместно разрабатываю проекты и веду креаторов.',
    collaborationLabel: 'В сотрудничестве с',
  },
  es: {
    heading: 'Sitios demo actuales y socios',
    description: 'Sitios web demo en desarrollo, páginas en construcción y agencias asociadas con las que desarrollo proyectos y gestiono creadores.',
    collaborationLabel: 'En colaboración con',
  },
  it: {
    heading: 'Siti demo attuali e partner',
    description: 'Siti demo in sviluppo, pagine in costruzione e agenzie partner con cui realizzo progetti e gestisco creator.',
    collaborationLabel: 'In collaborazione con',
  },
  uk: {
    heading: 'Поточні демо-сайти та партнери',
    description: 'Актуальні демо-сайти в розробці, сторінки в процесі запуску та партнерські агенції, з якими я спільно опрацьовую проєкти й веду креаторів.',
    collaborationLabel: 'У співпраці з',
  },
  el: {
    heading: 'Τρέχοντα demo sites & συνεργάτες',
    description: 'Ενεργά demo websites, σελίδες υπό κατασκευή και συνεργαζόμενα agencies με τα οποία υλοποιώ έργα και διαχειρίζομαι creators.',
    collaborationLabel: 'Σε συνεργασία με',
  },
  pt: {
    heading: 'Sites demo atuais e parceiros',
    description: 'Websites demo em desenvolvimento, páginas em construção e agências parceiras com quem desenvolvo projetos e faço gestão de criadores.',
    collaborationLabel: 'Em colaboração com',
  },
  zh: {
    heading: '当前演示站点与合作伙伴',
    description: '正在开发中的演示网站、筹备中的上线页面，以及与我共同推进项目和运营创作者的合作伙伴机构。',
    collaborationLabel: '合作方：',
  },
  ja: {
    heading: '公開中のデモサイト＆パートナー',
    description: '開発中のデモサイト、準備中のWebサイト、そしてプロジェクトの共同制作やクリエイターマネジメントを行うパートナーエージェンシー。',
    collaborationLabel: '協業パートナー：',
  },
}

type DemoEntryCopy = Record<Language, { title: string; description: string; badge: string }>

const verdiBetaCopy: DemoEntryCopy = {
  de: {
    badge: 'Demo-Site · Beta',
    title: 'Ristorante Verdi Pizzeria – Demo-Site',
    description: 'Aktuelle Beta-Website für das Ristorante Verdi in Hessisch Lichtenau: mit interaktiver Speisekarte (Steinofen-Pizza, Pasta & Salate), Vegetarisch-Filter, Google-Bewertungen, Galerie und Öffnungszeiten.',
  },
  en: {
    badge: 'Demo Site · Beta',
    title: 'Ristorante Verdi Pizzeria – Demo site',
    description: 'Active beta website for Ristorante Verdi in Hessisch Lichtenau featuring an interactive menu (stone-oven pizza, pasta & salads), vegetarian filter, Google reviews, gallery and opening hours.',
  },
  fr: {
    badge: 'Site démo · Bêta',
    title: 'Ristorante Verdi Pizzeria – Site démo',
    description: 'Version bêta actuelle pour le Ristorante Verdi à Hessisch Lichtenau : carte interactive (pizzas au feu de pierre, pâtes et salades), filtre végétarien, avis Google, galerie et horaires.',
  },
  ar: {
    badge: 'موقع تجريبي · بيتا',
    title: 'Ristorante Verdi Pizzeria – موقع تجريبي',
    description: 'موقع تجريبي حالي لمطعم Ristorante Verdi في هيسيش ليختناو، يضم قائمة طعام تفاعلية (بيتزا الفرن الحجري والباستا والسلطات) وفلتر للأطباق النباتية وتقييمات Google ومعرض صور ومواعيد العمل.',
  },
  th: {
    badge: 'เว็บไซต์เดโม · เบต้า',
    title: 'Ristorante Verdi Pizzeria – เว็บไซต์เดโม',
    description: 'เว็บไซต์เวอร์ชันเบต้าสำหรับ Ristorante Verdi ใน Hessisch Lichtenau พร้อมเมนูแบบโต้ตอบ (พิซซ่าเตาหิน พาสต้า และสลัด) ตัวกรองมังสวิรัติ รีวิว Google แกลเลอรี และเวลาเปิดทำการ',
  },
  hi: {
    badge: 'डेमो साइट · बीटा',
    title: 'Ristorante Verdi Pizzeria – डेमो साइट',
    description: 'Hessisch Lichtenau स्थित Ristorante Verdi की वर्तमान बीटा वेबसाइट: इंटरैक्टिव मेन्यू (स्टोन-ओवन पिज़्ज़ा, पास्ता और सलाद), शाकाहारी फ़िल्टर, Google समीक्षाएँ, गैलरी और खुलने का समय।',
  },
  tr: {
    badge: 'Demo Site · Beta',
    title: 'Ristorante Verdi Pizzeria – Demo site',
    description: 'Hessisch Lichtenau’daki Ristorante Verdi için güncel beta web sitesi: etkileşimli menü (taş fırın pizza, makarna ve salatalar), vejetaryen filtresi, Google yorumları, galeri ve çalışma saatleri.',
  },
  sq: {
    badge: 'Faqe demo · Beta',
    title: 'Ristorante Verdi Pizzeria – Faqe demo',
    description: 'Faqe beta aktuale për Ristorante Verdi në Hessisch Lichtenau: me menu interaktive (pica në furrë guri, pasta dhe sallata), filtër vegjetarian, vlerësime në Google, galeri dhe orar.',
  },
  ru: {
    badge: 'Демо-сайт · Бета',
    title: 'Ristorante Verdi Pizzeria – Демо-сайт',
    description: 'Актуальная бета-версия сайта для Ristorante Verdi в Хессиш-Лихтенау: интерактивное меню (пицца из каменной печи, паста и салаты), вегетарианский фильтр, отзывы Google, галерея и часы работы.',
  },
  es: {
    badge: 'Sitio demo · Beta',
    title: 'Ristorante Verdi Pizzeria – Sitio demo',
    description: 'Sitio web beta actual para Ristorante Verdi en Hessisch Lichtenau: carta interactiva (pizza en horno de piedra, pasta y ensaladas), filtro vegetariano, reseñas de Google, galería y horarios.',
  },
  it: {
    badge: 'Sito demo · Beta',
    title: 'Ristorante Verdi Pizzeria – Sito demo',
    description: 'Sito beta attuale per il Ristorante Verdi a Hessisch Lichtenau: menu interattivo (pizza nel forno a pietra, pasta e insalate), filtro vegetariano, recensioni Google, galleria e orari di apertura.',
  },
  uk: {
    badge: 'Демо-сайт · Бета',
    title: 'Ristorante Verdi Pizzeria – Демо-сайт',
    description: 'Актуальна бета-версія сайту для Ristorante Verdi у Гессіш-Ліхтенау: інтерактивне меню (піца з кам’яної печі, паста й салати), вегетаріанський фільтр, відгуки Google, галерея та графік роботи.',
  },
  el: {
    badge: 'Demo Site · Beta',
    title: 'Ristorante Verdi Pizzeria – Demo site',
    description: 'Τρέχουσα beta ιστοσελίδα για το Ristorante Verdi στο Hessisch Lichtenau: διαδραστικό μενού (πίτσα σε πετρόφουρνο, ζυμαρικά και σαλάτες), φίλτρο χορτοφαγικών, αξιολογήσεις Google, γκαλερί και ωράριο.',
  },
  pt: {
    badge: 'Site demo · Beta',
    title: 'Ristorante Verdi Pizzeria – Site demo',
    description: 'Website beta atual para o Ristorante Verdi em Hessisch Lichtenau: ementa interativa (pizza em forno de pedra, massas e saladas), filtro vegetariano, avaliações Google, galeria e horários.',
  },
  zh: {
    badge: '演示站点 · Beta',
    title: 'Ristorante Verdi Pizzeria – 演示网站',
    description: '位于 Hessisch Lichtenau 的 Ristorante Verdi 披萨餐厅测试版网站：包含交互式菜单（石炉披萨、意面与沙拉）、素食筛选、Google 评价、图片画廊与营业时间。',
  },
  ja: {
    badge: 'デモサイト・Beta',
    title: 'Ristorante Verdi Pizzeria – デモサイト',
    description: 'Hessisch Lichtenau の Ristorante Verdi 向けベータ版サイト。石窯ピザ・パスタ・サラダのインタラクティブメニュー、ベジタリアンフィルター、Googleレビュー、ギャラリー、営業時間を掲載。',
  },
}

const casaManoloCopy: DemoEntryCopy = {
  de: {
    badge: 'Demo-Site · Gastronomie',
    title: 'Casa Manolo Segundo Kassel – Demo-Site',
    description: 'Premium-Webauftritt für das spanische Spezialitäten-Restaurant Casa Manolo Segundo in Kassel-Mitte: mit interaktiver Tapas- & Getränkekarte, 50-Weine-Sektion, Paella-Vorbestellung und nahtloser OpenTable-Tischreservierung.',
  },
  en: {
    badge: 'Demo Site · Hospitality',
    title: 'Casa Manolo Segundo Kassel – Demo site',
    description: 'Premium website concept for Spanish tapas restaurant Casa Manolo Segundo in Kassel featuring an interactive digital menu, 50 Spanish wines section, Paella pre-order flow and seamless OpenTable table reservation.',
  },
  fr: {
    badge: 'Site démo · Gastronomie',
    title: 'Casa Manolo Segundo Kassel – Site démo',
    description: 'Site vitrine haut de gamme pour le restaurant espagnol Casa Manolo Segundo à Kassel : carte interactive de tapas, sélection de 50 vins, précommande de paella et réservation OpenTable intégrée.',
  },
  ar: {
    badge: 'موقع تجريبي · مطاعم',
    title: 'Casa Manolo Segundo Kassel – موقع تجريبي',
    description: 'موقع فاخر لمطعم التاباس الإسباني Casa Manolo Segundo في كاسل يضم قائمة طعام تفاعلية، قسم 50 نبيذاً إسبانياً، طلب الباييلا المسبق وحجز الطاولات عبر OpenTable.',
  },
  th: {
    badge: 'เว็บไซต์เดโม · ร้านอาหาร',
    title: 'Casa Manolo Segundo Kassel – เว็บไซต์เดโม',
    description: 'เว็บไซต์ระดับพรีเมียมสำหรับร้านอาหารสเปน Casa Manolo Segundo ใน Kassel พร้อมเมนูดิจิทัลแบบโต้ตอบ ไวน์สเปน 50 ชนิด การสั่งจองปาเอย่าล่วงหน้า และระบบจองโต๊ะ OpenTable',
  },
  hi: {
    badge: 'डेमो साइट · रेस्तरां',
    title: 'Casa Manolo Segundo Kassel – डेमो साइट',
    description: 'कैसेल में स्पैनिश तापास रेस्तरां Casa Manolo Segundo के लिए प्रीमियम वेबसाइट: इंटरैक्टिव डिजिटल मेन्यू, 50 स्पैनिश वाइन, पएला प्री-ऑर्डर और OpenTable टेबल बुकिंग।',
  },
  tr: {
    badge: 'Demo Site · Gastronomi',
    title: 'Casa Manolo Segundo Kassel – Demo site',
    description: 'Kassel’deki İspanyol tapas restoranı Casa Manolo Segundo için premium web sitesi: etkileşimli dijital menü, 50 İspanyol şarabı, Paella ön siparişi ve OpenTable masa rezervasyonu.',
  },
  sq: {
    badge: 'Faqe demo · Gastronomi',
    title: 'Casa Manolo Segundo Kassel – Faqe demo',
    description: 'Faqe premium për restorantin spanjoll Casa Manolo Segundo në Kassel: menu interaktive tapas, 50 verëra spanjolle, porosi paraprake për paella dhe rezervim tavoline me OpenTable.',
  },
  ru: {
    badge: 'Демо-сайт · Гастрономия',
    title: 'Casa Manolo Segundo Kassel – Демо-сайт',
    description: 'Премиальный сайт для испанского тапас-ресторана Casa Manolo Segundo в Касселе: интерактивное меню, 50 испанских вин, предзаказ паэльи и бронирование столиков через OpenTable.',
  },
  es: {
    badge: 'Sitio demo · Gastronomía',
    title: 'Casa Manolo Segundo Kassel – Sitio demo',
    description: 'Web premium para el restaurante español Casa Manolo Segundo en Kassel: carta digital interactiva de tapas, selección de 50 vinos, reserva previa de paella y reservas con OpenTable.',
  },
  it: {
    badge: 'Sito demo · Gastronomia',
    title: 'Casa Manolo Segundo Kassel – Sito demo',
    description: 'Sito premium per il ristorante spagnolo Casa Manolo Segundo a Kassel: menu digitale interattivo, 50 vini spagnoli, preordine paella e prenotazione tavoli integrata con OpenTable.',
  },
  uk: {
    badge: 'Демо-сайт · Гастрономія',
    title: 'Casa Manolo Segundo Kassel – Демо-сайт',
    description: 'Преміальний сайт для іспанського тапас-ресторану Casa Manolo Segundo у Касселі: інтерактивне меню, 50 іспанських вин, попереднє замовлення паельї та бронювання через OpenTable.',
  },
  el: {
    badge: 'Demo Site · Γαστρονομία',
    title: 'Casa Manolo Segundo Kassel – Demo site',
    description: 'Premium ιστοσελίδα για το ισπανικό εστιατόριο Casa Manolo Segundo στο Kassel με διαδραστικό μενού τάπας, 50 κρασιά, προπαραγγελία παέγια και κράτηση τραπεζιού μέσω OpenTable.',
  },
  pt: {
    badge: 'Site demo · Gastronomia',
    title: 'Casa Manolo Segundo Kassel – Site demo',
    description: 'Website premium para o restaurante espanhol Casa Manolo Segundo em Kassel: ementa digital interativa, 50 vinhos espanhóis, pré-encomenda de paella e reserva integrada OpenTable.',
  },
  zh: {
    badge: '演示站点 · 餐饮',
    title: 'Casa Manolo Segundo Kassel – 演示网站',
    description: '卡塞尔西班牙塔帕斯餐厅 Casa Manolo Segundo 高端展示网站：交互式数字菜单、50款西班牙葡萄酒、海鲜饭预订与 OpenTable 在线订座。',
  },
  ja: {
    badge: 'デモサイト・グルメ',
    title: 'Casa Manolo Segundo Kassel – デモサイト',
    description: 'カッセルのスペイン・タパスレストラン Casa Manolo Segundo のプレミアムサイト。インタラクティブメニュー、50種のスペインワイン、パエリア事前予約、OpenTable予約連携を搭載。',
  },
}

const anyasGlambarCopy: DemoEntryCopy = {
  de: {
    badge: 'Demo-Site · Beauty & Academy',
    title: 'Anyas Glambar Mannheim – Demo-Site',
    description: 'Edler Webauftritt für Anyas Glambar in den Mannheimer Quadraten: mit Leistungsübersicht für Wimpernverlängerung, Aqua Facial, Make-up & Diodenlaser, zertifizierter Wimpern-Academy und Dark/Light-Mode.',
  },
  en: {
    badge: 'Demo Site · Beauty & Academy',
    title: 'Anyas Glambar Mannheim – Demo site',
    description: 'Elegant website concept for Anyas Glambar in Mannheim featuring eyelash extensions, Aqua Facial, make-up & diode laser treatments, certified lash academy courses and dark/light mode.',
  },
  fr: {
    badge: 'Site démo · Beauté & Academy',
    title: 'Anyas Glambar Mannheim – Site démo',
    description: 'Site élégant pour Anyas Glambar à Mannheim : extensions de cils, Aqua Facial, maquillage, épilation laser diode, formations certifiées Lash Academy et mode sombre/clair.',
  },
  ar: {
    badge: 'موقع تجريبي · تجميل وأكاديمية',
    title: 'Anyas Glambar Mannheim – موقع تجريبي',
    description: 'موقع أنيق لـ Anyas Glambar في مانهايم يعرض خدمات تركيب الرموش وAqua Facial والمكياج وإزالة الشعر بالليزر ودورات الأكاديمية المعتمدة مع الوضع الداكن والفاتح.',
  },
  th: {
    badge: 'เว็บไซต์เดโม · ความงามและอะคาเดมี',
    title: 'Anyas Glambar Mannheim – เว็บไซต์เดโม',
    description: 'เว็บไซต์ระดับพรีเมียมสำหรับ Anyas Glambar ใน Mannheim ครบทั้งบริการต่อขนตา Aqua Facial แต่งหน้า เลเซอร์กำจัดขน และคอร์สสอนต่อขนตาพร้อมใบรับรอง รวมถึงโหมดมืด/สว่าง',
  },
  hi: {
    badge: 'डेमो साइट · ब्यूटी और एकेडमी',
    title: 'Anyas Glambar Mannheim – डेमो साइट',
    description: 'मैनहाइम में Anyas Glambar के लिए प्रीमियम वेबसाइट: आईलैश एक्सटेंशन, एक्वा फेशियल, मेकअप, डायोड लेज़र हेयर रिमूवल, प्रमाणित लैश एकेडमी कोर्स और डार्क/लाइट मोड।',
  },
  tr: {
    badge: 'Demo Site · Güzellik & Akademi',
    title: 'Anyas Glambar Mannheim – Demo site',
    description: 'Mannheim’daki Anyas Glambar için şık web sitesi: kirpik uzatma, Aqua Facial, makyaj ve diyot lazer hizmetleri, sertifikalı kirpik akademisi eğitimleri ve karanlık/aydınlık mod.',
  },
  sq: {
    badge: 'Faqe demo · Bukuri & Akademi',
    title: 'Anyas Glambar Mannheim – Faqe demo',
    description: 'Faqe elegante për Anyas Glambar në Mannheim me zgjatje qerpikësh, Aqua Facial, grim, epilim me lazer diode, trajnime të certifikuara Lash Academy dhe modalitet të errët/të ndritshëm.',
  },
  ru: {
    badge: 'Демо-сайт · Бьюти и академия',
    title: 'Anyas Glambar Mannheim – Демо-сайт',
    description: 'Элегантный сайт для Anyas Glambar в Мангейме: наращивание ресниц, Aqua Facial, макияж, диодный лазер, сертифицированные курсы Lash Academy и тёмная/светлая тема.',
  },
  es: {
    badge: 'Sitio demo · Belleza y Academia',
    title: 'Anyas Glambar Mannheim – Sitio demo',
    description: 'Web elegante para Anyas Glambar en Mannheim con extensiones de pestañas, Aqua Facial, maquillaje, depilación láser de diodo, cursos certificados de Lash Academy y modo oscuro/claro.',
  },
  it: {
    badge: 'Sito demo · Beauty & Academy',
    title: 'Anyas Glambar Mannheim – Sito demo',
    description: 'Sito raffinato per Anyas Glambar a Mannheim con extension ciglia, Aqua Facial, make-up, laser a diodo, corsi certificati Lash Academy e modalità chiara/scura.',
  },
  uk: {
    badge: 'Демо-сайт · Бʼюті та академія',
    title: 'Anyas Glambar Mannheim – Демо-сайт',
    description: 'Елегантний сайт для Anyas Glambar у Мангаймі: нарощування вій, Aqua Facial, макіяж, діодний лазер, сертифіковані курси Lash Academy та темна/світла тема.',
  },
  el: {
    badge: 'Demo Site · Ομορφιά & Ακαδημία',
    title: 'Anyas Glambar Mannheim – Demo site',
    description: 'Κομψή ιστοσελίδα για το Anyas Glambar στο Mannheim με extensions βλεφαρίδων, Aqua Facial, μακιγιάζ, διοδικό λέιζερ, πιστοποιημένα σεμινάρια Lash Academy και dark/light mode.',
  },
  pt: {
    badge: 'Site demo · Beleza & Academia',
    title: 'Anyas Glambar Mannheim – Site demo',
    description: 'Website elegante para Anyas Glambar em Mannheim com extensão de pestanas, Aqua Facial, maquilhagem, laser de díodo, cursos certificados de Lash Academy e modo escuro/claro.',
  },
  zh: {
    badge: '演示站点 · 美业与学院',
    title: 'Anyas Glambar Mannheim – 演示网站',
    description: '曼海姆 Anyas Glambar 高端美业网站：展示美睫、水光护理 Aqua Facial、彩妆与半导体激光脱毛项目、认证美睫学院课程以及深浅色主题切换。',
  },
  ja: {
    badge: 'デモサイト・ビューティー',
    title: 'Anyas Glambar Mannheim – デモサイト',
    description: 'マンハイムの Anyas Glambar 向けエレガントサイト。まつげエクステ、アクアフェイシャル、メイク、ダイオードレーザー脱毛、認定ラッシュアカデミー講座とダーク/ライト切替を搭載。',
  },
}

const fourTwentyOffenbachCopy: DemoEntryCopy = {
  de: {
    badge: 'Demo-Site · Lounge',
    title: 'Four Twenty 420 Lounge Offenbach – Demo-Site',
    description: 'Moderner Webauftritt für die Four Twenty 420 Premium Lounge in Offenbach am Main: mit Chesterfield-Atmosphäre, digitaler Getränkekarte, M-Box-Bereich und direkter Online-Tischreservierung.',
  },
  en: {
    badge: 'Demo Site · Lounge',
    title: 'Four Twenty 420 Lounge Offenbach – Demo site',
    description: 'Modern website concept for Four Twenty 420 Premium Lounge in Offenbach am Main featuring Chesterfield lounge ambiance, digital drinks menu, M-Box area and direct online table booking.',
  },
  fr: {
    badge: 'Site démo · Lounge',
    title: 'Four Twenty 420 Lounge Offenbach – Site démo',
    description: 'Site moderne pour le Four Twenty 420 Premium Lounge à Offenbach : ambiance Chesterfield, carte digitale des boissons, espace M-Box et réservation de table en ligne directe.',
  },
  ar: {
    badge: 'موقع تجريبي · لاونج',
    title: 'Four Twenty 420 Lounge Offenbach – موقع تجريبي',
    description: 'موقع عصري لـ Four Twenty 420 Premium Lounge في أوفنباخ يبرز أجواء تشيسترفيلد، قائمة المشروبات الرقمية، منطقة M-Box وحجز الطاولات المباشر عبر الإنترنت.',
  },
  th: {
    badge: 'เว็บไซต์เดโม · เลานจ์',
    title: 'Four Twenty 420 Lounge Offenbach – เว็บไซต์เดโม',
    description: 'เว็บไซต์สไตล์โมเดิร์นสำหรับ Four Twenty 420 Premium Lounge ใน Offenbach พร้อมบรรยากาศโซฟา Chesterfield เมนูเครื่องดื่มดิจิทัล โซน M-Box และระบบจองโต๊ะออนไลน์โดยตรง',
  },
  hi: {
    badge: 'डेमो साइट · लाउंज',
    title: 'Four Twenty 420 Lounge Offenbach – डेमो साइट',
    description: 'ऑफ़ेनबाख में Four Twenty 420 Premium Lounge के लिए आधुनिक वेबसाइट: चेस्टरफील्ड लाउंज माहौल, डिजिटल ड्रिंक्स मेन्यू, M-Box ज़ोन और सीधी ऑनलाइन टेबल बुकिंग।',
  },
  tr: {
    badge: 'Demo Site · Lounge',
    title: 'Four Twenty 420 Lounge Offenbach – Demo site',
    description: 'Offenbach’taki Four Twenty 420 Premium Lounge için modern web sitesi: Chesterfield lounge atmosferi, dijital içecek menüsü, M-Box alanı ve doğrudan çevrimiçi masa rezervasyonu.',
  },
  sq: {
    badge: 'Faqe demo · Lounge',
    title: 'Four Twenty 420 Lounge Offenbach – Faqe demo',
    description: 'Faqe moderne për Four Twenty 420 Premium Lounge në Offenbach: atmosferë Chesterfield, menu digjitale pijesh, zonë M-Box dhe rezervim i drejtpërdrejtë tavoline online.',
  },
  ru: {
    badge: 'Демо-сайт · Лаунж',
    title: 'Four Twenty 420 Lounge Offenbach – Демо-сайт',
    description: 'Современный сайт для Four Twenty 420 Premium Lounge в Оффенбахе: атмосфера Chesterfield, цифровое меню напитков, зона M-Box и прямое онлайн-бронирование столиков.',
  },
  es: {
    badge: 'Sitio demo · Lounge',
    title: 'Four Twenty 420 Lounge Offenbach – Sitio demo',
    description: 'Web moderna para Four Twenty 420 Premium Lounge en Offenbach con ambiente Chesterfield, carta digital de bebidas, zona M-Box y reserva de mesa online directa.',
  },
  it: {
    badge: 'Sito demo · Lounge',
    title: 'Four Twenty 420 Lounge Offenbach – Sito demo',
    description: 'Sito moderno per Four Twenty 420 Premium Lounge a Offenbach con atmosfera Chesterfield, menu digitale dei drink, area M-Box e prenotazione tavoli online diretta.',
  },
  uk: {
    badge: 'Демо-сайт · Лаунж',
    title: 'Four Twenty 420 Lounge Offenbach – Демо-сайт',
    description: 'Сучасний сайт для Four Twenty 420 Premium Lounge в Оффенбасі: атмосфера Chesterfield, цифрове меню напоїв, зона M-Box та пряме онлайн-бронювання столиків.',
  },
  el: {
    badge: 'Demo Site · Lounge',
    title: 'Four Twenty 420 Lounge Offenbach – Demo site',
    description: 'Σύγχρονη ιστοσελίδα για το Four Twenty 420 Premium Lounge στο Offenbach με ατμόσφαιρα Chesterfield, ψηφιακό μενού ποτών, χώρο M-Box και άμεση online κράτηση τραπεζιού.',
  },
  pt: {
    badge: 'Site demo · Lounge',
    title: 'Four Twenty 420 Lounge Offenbach – Site demo',
    description: 'Website moderno para o Four Twenty 420 Premium Lounge em Offenbach com ambiente Chesterfield, carta digital de bebidas, área M-Box e reserva de mesa online direta.',
  },
  zh: {
    badge: '演示站点 · 休闲酒廊',
    title: 'Four Twenty 420 Lounge Offenbach – 演示网站',
    description: '奥芬巴赫 Four Twenty 420 Premium Lounge 现代展示网站：切斯特菲尔德沙发氛围、数字饮品单、M-Box 专区以及直接在线订座功能。',
  },
  ja: {
    badge: 'デモサイト・ラウンジ',
    title: 'Four Twenty 420 Lounge Offenbach – デモサイト',
    description: 'オッフェンバッハの Four Twenty 420 Premium Lounge 向けモダンサイト。チェスターフィールド空間、デジタルドリンクメニュー、M-Boxエリア、オンライン席予約を搭載。',
  },
}

const hazyDaysOffenbachCopy: DemoEntryCopy = {
  de: {
    badge: 'Demo-Site · Lounge & Gaming',
    title: "Haze'y Days Offenbach – Demo-Site",
    description: "Stilvoller Webauftritt für das moderne Rauchercafé & Social Space Haze'y Days in Offenbach am Main: mit PlayStation 5, Massagesesseln, 4-Screen-Sportwand, Drinks & Purize-Zubehör sowie DocNow24-Anbindung.",
  },
  en: {
    badge: 'Demo Site · Lounge & Gaming',
    title: "Haze'y Days Offenbach – Demo site",
    description: "Stylish website concept for modern smoker lounge & 21+ social space Haze'y Days in Offenbach featuring PlayStation 5, massage chairs, 4-screen sports wall, drinks, Purize accessories and DocNow24 integration.",
  },
  fr: {
    badge: 'Site démo · Lounge & Gaming',
    title: "Haze'y Days Offenbach – Site démo",
    description: "Site élégant pour le café-lounge et espace social 21+ Haze'y Days à Offenbach : PlayStation 5, fauteuils massants, mur sportif 4 écrans, boissons, accessoires Purize et intégration DocNow24.",
  },
  ar: {
    badge: 'موقع تجريبي · لاونج وألعاب',
    title: "Haze'y Days Offenbach – موقع تجريبي",
    description: "موقع عصري لمقهى ومساحة Haze'y Days الاجتماعية في أوفنباخ (21+) يضم PlayStation 5 وكراسي مساج وجدار رياضي بـ 4 شاشات ومشروبات وإكسسوارات Purize وربط DocNow24.",
  },
  th: {
    badge: 'เว็บไซต์เดโม · เลานจ์และเกมมิ่ง',
    title: "Haze'y Days Offenbach – เว็บไซต์เดโม",
    description: "เว็บไซต์สไตล์ทันสมัยสำหรับ Haze'y Days ใน Offenbach พื้นที่เลานจ์ 21+ พร้อม PlayStation 5 เก้าอี้นวด จอกีฬา 4 จอ เครื่องดื่ม อุปกรณ์ Purize และการเชื่อมต่อ DocNow24",
  },
  hi: {
    badge: 'डेमो साइट · लाउंज और गेमिंग',
    title: "Haze'y Days Offenbach – डेमो साइट",
    description: "ऑफ़ेनबाख में Haze'y Days 21+ सोशल स्पेस और लाउंज के लिए स्टाइलिश वेबसाइट: PlayStation 5, मसाज चेयर, 4-स्क्रीन स्पोर्ट्स वॉल, ड्रिंक्स, Purize एक्सेसरीज़ और DocNow24 इंटीग्रेशन।",
  },
  tr: {
    badge: 'Demo Site · Lounge & Gaming',
    title: "Haze'y Days Offenbach – Demo site",
    description: "Offenbach’taki 21+ sosyal alan ve lounge Haze'y Days için modern web sitesi: PlayStation 5, masaj koltukları, 4 ekranlı spor duvarı, içecekler, Purize aksesuarları ve DocNow24 entegrasyonu.",
  },
  sq: {
    badge: 'Faqe demo · Lounge & Gaming',
    title: "Haze'y Days Offenbach – Faqe demo",
    description: "Faqe moderne për lounge-in dhe hapësirën sociale 21+ Haze'y Days në Offenbach me PlayStation 5, kolltuqe masazhi, mur sportiv me 4 ekrane, pije, aksesorë Purize dhe integrim DocNow24.",
  },
  ru: {
    badge: 'Демо-сайт · Лаунж и гейминг',
    title: "Haze'y Days Offenbach – Демо-сайт",
    description: "Стильный сайт для современного лаунж-пространства 21+ Haze'y Days в Оффенбахе: PlayStation 5, массажные кресла, спорт-стена с 4 экранами, напитки, аксессуары Purize и интеграция DocNow24.",
  },
  es: {
    badge: 'Sitio demo · Lounge y Gaming',
    title: "Haze'y Days Offenbach – Sitio demo",
    description: "Web moderna para el lounge y espacio social 21+ Haze'y Days en Offenbach con PlayStation 5, sillones de masaje, pantalla deportiva de 4 monitores, bebidas, accesorios Purize e integración DocNow24.",
  },
  it: {
    badge: 'Sito demo · Lounge & Gaming',
    title: "Haze'y Days Offenbach – Sito demo",
    description: "Sito moderno per il lounge e social space 21+ Haze'y Days a Offenbach con PlayStation 5, poltrone massaggianti, parete sportiva a 4 schermi, drink, accessori Purize e integrazione DocNow24.",
  },
  uk: {
    badge: 'Демо-сайт · Лаунж і геймінг',
    title: "Haze'y Days Offenbach – Демо-сайт",
    description: "Стильний сайт для сучасного лаунж-простору 21+ Haze'y Days в Оффенбасі: PlayStation 5, масажні крісла, спорт-стіна з 4 екранами, напої, аксесуари Purize та інтеграція DocNow24.",
  },
  el: {
    badge: 'Demo Site · Lounge & Gaming',
    title: "Haze'y Days Offenbach – Demo site",
    description: "Κομψή ιστοσελίδα για το σύγχρονο lounge & social space 21+ Haze'y Days στο Offenbach με PlayStation 5, πολυθρόνες μασάζ, τοίχο 4 οθονών, ποτά, αξεσουάρ Purize και σύνδεση DocNow24.",
  },
  pt: {
    badge: 'Site demo · Lounge & Gaming',
    title: "Haze'y Days Offenbach – Site demo",
    description: "Website moderno para o lounge e espaço social 21+ Haze'y Days em Offenbach com PlayStation 5, cadeiras de massagem, parede desportiva de 4 ecrãs, bebidas, acessórios Purize e integração DocNow24.",
  },
  zh: {
    badge: '演示站点 · 休闲与电竞',
    title: "Haze'y Days Offenbach – 演示网站",
    description: "奥芬巴赫 21+ 潮流社交休闲空间 Haze'y Days 展示网站：配备 PlayStation 5、按摩椅、四屏体育墙、饮品、Purize 配件以及 DocNow24 集成服务。",
  },
  ja: {
    badge: 'デモサイト・ラウンジ＆ゲーム',
    title: "Haze'y Days Offenbach – デモサイト",
    description: "オッフェンバッハの21+ソーシャルラウンジ Haze'y Days 向けサイト。PS5、マッサージチェア、4画面スポーツウォール、ドリンク、Purizeグッズ、DocNow24連携を紹介。",
  },
}

const genZAgencyCopy: DemoEntryCopy = {
  de: {
    badge: 'Videoproduktion & Design',
    title: 'Gen Z Agency',
    description: 'Yasin und Zein aus Kassel zeigen ihre Arbeit für das Haze & Chill Café, Kassel United, Orchidee und die COCO Bar. Reels, Fotografie, Kampagnen und Speisekarten.',
  },
  en: {
    badge: 'Video production & design',
    title: 'Gen Z Agency',
    description: 'Yasin and Zein from Kassel share their reels, photos, campaigns and menu designs for Haze & Chill Café, Kassel United, Orchidee and COCO Bar.',
  },
  fr: {
    badge: 'Production vidéo et design',
    title: 'Gen Z Agency',
    description: 'Yasin et Zein, de Kassel, présentent leurs vidéos, photos, campagnes et menus pour Haze & Chill Café, Kassel United, Orchidee et COCO Bar.',
  },
  ar: {
    badge: 'إنتاج الفيديو والتصميم',
    title: 'Gen Z Agency',
    description: 'يعرض ياسين وزين من كاسل أعمالهما في إنتاج الفيديو والتصوير والحملات وتصميم قوائم الطعام لمقهى Haze & Chill وKassel United وOrchidee وCOCO Bar.',
  },
  th: {
    badge: 'ผลิตวิดีโอและออกแบบ',
    title: 'Gen Z Agency',
    description: 'Yasin และ Zein จากเมืองคาสเซิลนำเสนอผลงานวิดีโอสั้น ภาพถ่าย แคมเปญ และการออกแบบเมนูสำหรับ Haze & Chill Café, Kassel United, Orchidee และ COCO Bar',
  },
  hi: {
    badge: 'वीडियो प्रोडक्शन और डिज़ाइन',
    title: 'Gen Z Agency',
    description: 'कासेल के यासीन और ज़ैन ने Haze & Chill Café, Kassel United, Orchidee और COCO Bar के लिए रील, फ़ोटो, कैंपेन और मेन्यू डिज़ाइन तैयार किए हैं।',
  },
  tr: {
    badge: 'Video prodüksiyonu ve tasarım',
    title: 'Gen Z Agency',
    description: 'Kassel’den Yasin ve Zein’in Haze & Chill Café, Kassel United, Orchidee ve COCO Bar için hazırladığı kısa videolar, fotoğraflar, kampanyalar ve menü tasarımları.',
  },
  sq: {
    badge: 'Prodhim videosh dhe dizajn',
    title: 'Gen Z Agency',
    description: 'Yasin dhe Zein nga Kasseli prezantojnë video të shkurtra, fotografi, fushata dhe dizajne menush për Haze & Chill Café, Kassel United, Orchidee dhe COCO Bar.',
  },
  ru: {
    badge: 'Видеосъёмка и дизайн',
    title: 'Gen Z Agency',
    description: 'Ясин и Зейн из Касселя показывают свои короткие видео, фотографии, кампании и дизайн меню для Haze & Chill Café, Kassel United, Orchidee и COCO Bar.',
  },
  es: {
    badge: 'Producción de vídeo y diseño',
    title: 'Gen Z Agency',
    description: 'Yasin y Zein, de Kassel, presentan sus vídeos, fotografías, campañas y diseños de cartas para Haze & Chill Café, Kassel United, Orchidee y COCO Bar.',
  },
  it: {
    badge: 'Produzione video e design',
    title: 'Gen Z Agency',
    description: 'Yasin e Zein di Kassel presentano i loro reel, le fotografie, le campagne e i menù per Haze & Chill Café, Kassel United, Orchidee e COCO Bar.',
  },
  uk: {
    badge: 'Відеовиробництво та дизайн',
    title: 'Gen Z Agency',
    description: 'Ясін і Зейн із Касселя представляють короткі відео, фотографії, кампанії та дизайн меню для Haze & Chill Café, Kassel United, Orchidee й COCO Bar.',
  },
  el: {
    badge: 'Παραγωγή βίντεο και σχεδιασμός',
    title: 'Gen Z Agency',
    description: 'Ο Yasin και ο Zein από το Κάσελ παρουσιάζουν βίντεο, φωτογραφίες, καμπάνιες και μενού για το Haze & Chill Café, την Kassel United, το Orchidee και το COCO Bar.',
  },
  pt: {
    badge: 'Produção de vídeo e design',
    title: 'Gen Z Agency',
    description: 'Yasin e Zein, de Kassel, apresentam vídeos, fotografias, campanhas e menus para Haze & Chill Café, Kassel United, Orchidee e COCO Bar.',
  },
  zh: {
    badge: '视频制作与设计',
    title: 'Gen Z Agency',
    description: '来自卡塞尔的 Yasin 和 Zein 展示他们为 Haze & Chill Café、Kassel United、Orchidee 和 COCO Bar 制作的短视频、摄影作品、营销活动及菜单设计。',
  },
  ja: {
    badge: '映像制作とデザイン',
    title: 'Gen Z Agency',
    description: 'カッセルを拠点とする Yasin と Zein が、Haze & Chill Café、Kassel United、Orchidee、COCO Bar のショート動画、写真、キャンペーン、メニューデザインを紹介します。',
  },
}

const dovareCopy: DemoEntryCopy = {
  de: {
    badge: 'Partner · Im Aufbau',
    title: 'DOVARÉ – Partner & Pre-Launch-Site',
    description: 'Digitalagentur für hochwertige Websites und digitale Markenauftritte – derzeit mit Pre-Launch-Auftritt im Aufbau. Partner-Agentur, mit der ich gemeinsam Kundenprojekte ausarbeite und umsetze (u. a. Westfalen Help).',
  },
  en: {
    badge: 'Partner · In Progress',
    title: 'DOVARÉ – Partner & pre-launch site',
    description: 'Digital agency for high-end websites and brand experiences — currently live with its pre-launch page while the main site is being built. Partner agency I collaborate with on client projects (including Westfalen Help).',
  },
  fr: {
    badge: 'Partenaire · En construction',
    title: 'DOVARÉ – Partenaire & site pré-lancement',
    description: 'Agence digitale spécialisée dans les sites haut de gamme et les identités de marque, actuellement en phase de pré-lancement. Agence partenaire avec laquelle je conçois et réalise des projets clients (dont Westfalen Help).',
  },
  ar: {
    badge: 'شريك · قيد الإنشاء',
    title: 'DOVARÉ – شريك وموقع قيد الإطلاق',
    description: 'وكالة رقمية متخصصة في المواقع الراقية والهويات الرقمية، مع صفحة ما قبل الإطلاق حالياً. وكالة شريكة أعمل معها على تطوير وتنفيذ مشاريع العملاء (من بينها Westfalen Help).',
  },
  th: {
    badge: 'พาร์ตเนอร์ · กำลังพัฒนา',
    title: 'DOVARÉ – พาร์ตเนอร์และหน้า Pre-Launch',
    description: 'ดิจิทัลเอเจนซี่ด้านเว็บไซต์และแบรนด์ดิจิทัลระดับพรีเมียม ปัจจุบันอยู่ในช่วง Pre-Launch เป็นพาร์ตเนอร์ที่ร่วมกันวางแผนและพัฒนาโปรเจกต์ลูกค้า (รวมถึง Westfalen Help)',
  },
  hi: {
    badge: 'पार्टनर · निर्माणाधीन',
    title: 'DOVARÉ – पार्टनर और प्री-लॉन्च साइट',
    description: 'उच्च-स्तरीय वेबसाइट्स और डिजिटल ब्रांड प्रेज़ेंस के लिए डिजिटल एजेंसी — वर्तमान में प्री-लॉन्च चरण में। पार्टनर एजेंसी जिसके साथ मैं क्लाइंट प्रोजेक्ट्स (जैसे Westfalen Help) तैयार और कार्यान्वित करता हूँ।',
  },
  tr: {
    badge: 'İş Ortağı · Yapım Aşamasında',
    title: 'DOVARÉ – İş ortağı & ön lansman sitesi',
    description: 'Yüksek kaliteli web siteleri ve dijital marka kimlikleri geliştiren, şu anda ön lansman aşamasındaki dijital ajans. Müşteri projelerini (Westfalen Help dâhil) birlikte geliştirip hayata geçirdiğim iş ortağım.',
  },
  sq: {
    badge: 'Partner · Në ndërtim',
    title: 'DOVARÉ – Partner & faqe para-lansimi',
    description: 'Agjenci digjitale për faqe interneti cilësore dhe prezencë digjitale të markave, aktualisht në fazën para-lansimit. Agjenci partnere me të cilën zhvilloj dhe realizoj projekte klientësh (përfshirë Westfalen Help).',
  },
  ru: {
    badge: 'Партнёр · В разработке',
    title: 'DOVARÉ – Партнёр и pre-launch сайт',
    description: 'Диджитал-агентство, создающее сайты и цифровые бренд-образы — сейчас на этапе запуска нового сайта. Партнёрское агентство, с которым я совместно разрабатываю и реализую клиентские проекты (включая Westfalen Help).',
  },
  es: {
    badge: 'Socio · En construcción',
    title: 'DOVARÉ – Socio y sitio pre-lanzamiento',
    description: 'Agencia digital especializada en sitios web y presencia de marca de alto nivel, actualmente en fase de pre-lanzamiento. Agencia asociada con la que desarrollo proyectos para clientes (entre ellos Westfalen Help).',
  },
  it: {
    badge: 'Partner · In costruzione',
    title: 'DOVARÉ – Partner e sito pre-lancio',
    description: 'Agenzia digitale per siti web di alto livello e identità di marca, attualmente con pagina pre-lancio in costruzione. Agenzia partner con cui sviluppo e realizzo progetti clienti (tra cui Westfalen Help).',
  },
  uk: {
    badge: 'Партнер · У розробці',
    title: 'DOVARÉ – Партнер і pre-launch сайт',
    description: 'Диджитал-агенція, що створює якісні сайти й цифрові бренд-проєкти, наразі на етапі запуску нового сайту. Партнерська агенція, з якою я спільно опрацьовую та реалізую клієнтські проєкти (зокрема Westfalen Help).',
  },
  el: {
    badge: 'Συνεργάτης · Υπό κατασκευή',
    title: 'DOVARÉ – Συνεργάτης & pre-launch site',
    description: 'Ψηφιακό agency για υψηλής αισθητικής ιστοσελίδες και ψηφιακή ταυτότητα, αυτή τη στιγμή σε φάση pre-launch. Συνεργαζόμενο agency με το οποίο υλοποιούμε από κοινού έργα πελατών (όπως το Westfalen Help).',
  },
  pt: {
    badge: 'Parceiro · Em construção',
    title: 'DOVARÉ – Parceiro e site pré-lançamento',
    description: 'Agência digital focada em websites e identidades digitais de excelência, atualmente em fase de pré-lançamento. Agência parceira com quem desenvolvo projetos para clientes (incluindo a Westfalen Help).',
  },
  zh: {
    badge: '合作伙伴 · 筹备上线',
    title: 'DOVARÉ – 合作伙伴与预上线页面',
    description: '专注于高端网站与数字品牌形象的数字机构，目前主站正在构建中。与我共同策划和落地客户项目（包括 Westfalen Help）的合作伙伴机构。',
  },
  ja: {
    badge: 'パートナー・制作中',
    title: 'DOVARÉ – パートナー＆プレローンチサイト',
    description: '高品質なウェブサイトとデジタルブランディングを手掛けるデジタルエージェンシー（現在メインサイト構築中）。Westfalen Help をはじめ、クライアント案件を共同で進めるパートナーです。',
  },
}

const nextstepCopy: DemoEntryCopy = {
  de: {
    badge: 'Partner · Creator Management',
    title: 'NEXTSTEP Agency – Creator & Talent Management',
    description: 'Agentur für Influencer Marketing, Brand Partnerships und Creator-Management (19+ Mio. Community). Partner, mit dem ich gemeinsam Projekte ausarbeite sowie Creator betreue und manage.',
  },
  en: {
    badge: 'Partner · Creator Management',
    title: 'NEXTSTEP Agency – Creator & Talent Management',
    description: 'Agency for influencer marketing, brand partnerships and creator management (19M+ combined community). Partner agency I collaborate with on joint projects and creator management.',
  },
  fr: {
    badge: 'Partenaire · Gestion de créateurs',
    title: 'NEXTSTEP Agency – Gestion de créateurs & talents',
    description: 'Agence de marketing d’influence, de partenariats de marques et de gestion de créateurs (communauté de plus de 19 M). Partenaire avec lequel je développe des projets et gère des créateurs.',
  },
  ar: {
    badge: 'شريك · إدارة صناع المحتوى',
    title: 'NEXTSTEP Agency – إدارة صناع المحتوى والمواهب',
    description: 'وكالة للتسويق عبر المؤثرين وشراكات العلامات التجارية وإدارة صناع المحتوى (مجتمع يتجاوز 19 مليون متابع). شريك أعمل معه على تطوير المشاريع وإدارة صناع المحتوى.',
  },
  th: {
    badge: 'พาร์ตเนอร์ · บริหารครีเอเตอร์',
    title: 'NEXTSTEP Agency – บริหารครีเอเตอร์และทาเลนต์',
    description: 'เอเจนซี่ด้านอินฟลูเอนเซอร์มาร์เก็ตติ้ง พาร์ตเนอร์แบรนด์ และการดูแลครีเอเตอร์ (คอมมูนิตี้กว่า 19 ล้าน) พาร์ตเนอร์ที่ร่วมกันพัฒนาโปรเจกต์และดูแลจัดการครีเอเตอร์',
  },
  hi: {
    badge: 'पार्टनर · क्रिएटर मैनेजमेंट',
    title: 'NEXTSTEP Agency – क्रिएटर और टैलेंट मैनेजमेंट',
    description: 'इन्फ्लुएंसर मार्केटिंग, ब्रांड पार्टनरशिप्स और क्रिएटर मैनेजमेंट की एजेंसी (19M+ कम्युनिटी)। पार्टनर जिसके साथ मैं प्रोजेक्ट्स तैयार करता हूँ और क्रिएटर्स का प्रबंधन करता हूँ।',
  },
  tr: {
    badge: 'İş Ortağı · Creator Management',
    title: 'NEXTSTEP Agency – Creator & Talent Management',
    description: 'Influencer pazarlama, marka iş birlikleri ve içerik üreticisi yönetimi ajansı (19+ milyon topluluk). Projeleri birlikte geliştirdiğim ve içerik üreticilerini yönettiğim iş ortağı.',
  },
  sq: {
    badge: 'Partner · Menaxhim Krijuesish',
    title: 'NEXTSTEP Agency – Creator & Talent Management',
    description: 'Agjenci për influencer marketing, partneritete me marka dhe menaxhim krijuesish (komunitet mbi 19 mln). Partner me të cilin zhvilloj projekte të përbashkëta dhe menaxhoj krijues.',
  },
  ru: {
    badge: 'Партнёр · Менеджмент креаторов',
    title: 'NEXTSTEP Agency – Creator & Talent Management',
    description: 'Агентство инфлюенс-маркетинга, бренд-партнёрств и менеджмента креаторов (аудитория более 19 млн). Партнёр, с которым я совместно прорабатываю проекты и веду креаторов.',
  },
  es: {
    badge: 'Socio · Gestión de creadores',
    title: 'NEXTSTEP Agency – Creator & Talent Management',
    description: 'Agencia de marketing de influencers, alianzas con marcas y gestión de creadores (comunidad de más de 19 M). Socio con el que desarrollo proyectos conjuntos y gestiono creadores.',
  },
  it: {
    badge: 'Partner · Creator Management',
    title: 'NEXTSTEP Agency – Creator & Talent Management',
    description: 'Agenzia di influencer marketing, brand partnership e gestione creator (community oltre 19 mln). Partner con cui sviluppo progetti condivisi e seguo la gestione dei creator.',
  },
  uk: {
    badge: 'Партнер · Менеджмент креаторів',
    title: 'NEXTSTEP Agency – Creator & Talent Management',
    description: 'Агенція інфлюенс-маркетингу, бренд-партнерств і менеджменту креаторів (аудиторія понад 19 млн). Партнер, із яким я спільно опрацьовую проєкти та веду креаторів.',
  },
  el: {
    badge: 'Συνεργάτης · Creator Management',
    title: 'NEXTSTEP Agency – Creator & Talent Management',
    description: 'Agency για influencer marketing, συνεργασίες με brands και διαχείριση creators (κοινότητα 19+ εκ.). Συνεργάτης με τον οποίο αναπτύσσω κοινά έργα και διαχειρίζομαι creators.',
  },
  pt: {
    badge: 'Parceiro · Gestão de Criadores',
    title: 'NEXTSTEP Agency – Creator & Talent Management',
    description: 'Agência de marketing de influência, parcerias com marcas e gestão de criadores (comunidade de mais de 19 M). Parceiro com quem desenvolvo projetos em conjunto e faço gestão de criadores.',
  },
  zh: {
    badge: '合作伙伴 · 创作者运营',
    title: 'NEXTSTEP Agency – 创作者与达人经纪机构',
    description: '专注于达人营销、品牌合作与创作者管理的机构（覆盖 1900 万+ 粉丝社群）。与我共同推进合作项目并开展创作者运营与管理的合作伙伴。',
  },
  ja: {
    badge: 'パートナー・クリエイター管理',
    title: 'NEXTSTEP Agency – クリエイター＆タレントマネジメント',
    description: 'インフルエンサーマーケティング、ブランドパートナーシップ、クリエイターマネジメントを手掛けるエージェンシー（総コミュニティ1,900万人以上）。プロジェクトの共同推進およびクリエイター管理を行うパートナーです。',
  },
}

const kvpHelsaCopy: DemoEntryCopy = {
  de: {
    badge: 'Demo-Site · mit DOVARÉ',
    title: 'Landgasthof König von Preußen – Demo-Site',
    description: 'Gemeinsam mit DOVARÉ ausgearbeitete Demo-Website für den Landgasthof König von Preußen in Helsa bei Kassel: Restaurant, Biergarten und zehn Hotelzimmer mit saisonaler Speisekarte, Online-Tischreservierung und Zimmerbuchung.',
  },
  en: {
    badge: 'Demo Site · with DOVARÉ',
    title: 'Landgasthof König von Preußen – Demo site',
    description: 'Demo website developed together with DOVARÉ for Landgasthof König von Preußen in Helsa near Kassel: restaurant, beer garden and ten hotel rooms featuring a seasonal menu, online table reservations and room booking.',
  },
  fr: {
    badge: 'Site démo · avec DOVARÉ',
    title: 'Landgasthof König von Preußen – Site démo',
    description: 'Site démo conçu avec DOVARÉ pour le Landgasthof König von Preußen à Helsa près de Kassel : restaurant, biergarten et dix chambres d’hôtel avec carte saisonnière, réservation de table en ligne et réservation de chambres.',
  },
  ar: {
    badge: 'موقع تجريبي · مع DOVARÉ',
    title: 'Landgasthof König von Preußen – موقع تجريبي',
    description: 'موقع تجريبي أُعدّ بالتعاون مع DOVARÉ لصالح Landgasthof König von Preußen في هيلسا قرب كاسل: مطعم وحديقة بيرة وعشر غرف فندقية مع قائمة موسمية وحجز طاولات وغرف عبر الإنترنت.',
  },
  th: {
    badge: 'เว็บไซต์เดโม · ร่วมกับ DOVARÉ',
    title: 'Landgasthof König von Preußen – เว็บไซต์เดโม',
    description: 'เว็บไซต์เดโมที่พัฒนาร่วมกับ DOVARÉ สำหรับ Landgasthof König von Preußen ใน Helsa ใกล้คัสเซิล: ร้านอาหาร ลานเบียร์ และห้องพักโรงแรม 10 ห้อง พร้อมเมนูตามฤดูกาล จองโต๊ะออนไลน์ และจองห้องพัก',
  },
  hi: {
    badge: 'डेमो साइट · DOVARÉ के साथ',
    title: 'Landgasthof König von Preußen – डेमो साइट',
    description: 'DOVARÉ के साथ मिलकर कासेल के पास Helsa स्थित Landgasthof König von Preußen के लिए तैयार डेमो वेबसाइट: रेस्तराँ, बीयर गार्डन और दस होटल कमरे, मौसमी मेन्यू, ऑनलाइन टेबल और कमरा बुकिंग के साथ।',
  },
  tr: {
    badge: 'Demo Site · DOVARÉ ile',
    title: 'Landgasthof König von Preußen – Demo site',
    description: 'Kassel yakınındaki Helsa’da yer alan Landgasthof König von Preußen için DOVARÉ ile birlikte hazırlanan demo web sitesi: mevsimlik menü, çevrimiçi masa ve oda rezervasyonu içeren restoran, bira bahçesi ve on otel odası.',
  },
  sq: {
    badge: 'Faqe demo · me DOVARÉ',
    title: 'Landgasthof König von Preußen – Faqe demo',
    description: 'Faqe demo e punuar së bashku me DOVARÉ për Landgasthof König von Preußen në Helsa pranë Kassel: restorant, kopsht birre dhe dhjetë dhoma hoteli me menu sezonale, rezervim tavoline dhe dhomash online.',
  },
  ru: {
    badge: 'Демо-сайт · с DOVARÉ',
    title: 'Landgasthof König von Preußen – Демо-сайт',
    description: 'Демо-сайт, разработанный совместно с DOVARÉ для Landgasthof König von Preußen в Хельзе под Касселем: ресторан, пивной сад и десять гостиничных номеров с сезонным меню, онлайн-бронированием столиков и номеров.',
  },
  es: {
    badge: 'Sitio demo · con DOVARÉ',
    title: 'Landgasthof König von Preußen – Sitio demo',
    description: 'Sitio web demo desarrollado junto con DOVARÉ para Landgasthof König von Preußen en Helsa cerca de Kassel: restaurante, biergarten y diez habitaciones de hotel con carta de temporada y reservas online.',
  },
  it: {
    badge: 'Sito demo · con DOVARÉ',
    title: 'Landgasthof König von Preußen – Sito demo',
    description: 'Sito demo realizzato insieme a DOVARÉ per il Landgasthof König von Preußen a Helsa vicino a Kassel: ristorante, biergarten e dieci camere d’hotel con menu stagionale, prenotazione tavoli e camere online.',
  },
  uk: {
    badge: 'Демо-сайт · із DOVARÉ',
    title: 'Landgasthof König von Preußen – Демо-сайт',
    description: 'Демо-сайт, розроблений спільно з DOVARÉ для Landgasthof König von Preußen у Гельзі поблизу Касселя: ресторан, пивний сад і десять готельних номерів із сезонним меню, онлайн-бронюванням столиків і номерів.',
  },
  el: {
    badge: 'Demo Site · με DOVARÉ',
    title: 'Landgasthof König von Preußen – Demo site',
    description: 'Demo ιστοσελίδα που δημιουργήθηκε σε συνεργασία με τη DOVARÉ για το Landgasthof König von Preußen στη Helsa κοντά στο Κάσελ: εστιατόριο, biergarten και δέκα δωμάτια ξενοδοχείου με εποχικό μενού και online κρατήσεις.',
  },
  pt: {
    badge: 'Site demo · com DOVARÉ',
    title: 'Landgasthof König von Preußen – Site demo',
    description: 'Website demo desenvolvido em conjunto com a DOVARÉ para o Landgasthof König von Preußen em Helsa perto de Kassel: restaurante, biergarten e dez quartos de hotel com ementa sazonal e reservas online.',
  },
  zh: {
    badge: '演示站点 · 与 DOVARÉ 合作',
    title: 'Landgasthof König von Preußen – 演示网站',
    description: '与 DOVARÉ 共同为卡塞尔附近 Helsa 的 Landgasthof König von Preußen 打造的演示网站：涵盖餐厅、啤酒花园与十间客房，提供季节菜单及在线订座与订房功能。',
  },
  ja: {
    badge: 'デモサイト・DOVARÉ協業',
    title: 'Landgasthof König von Preußen – デモサイト',
    description: 'DOVARÉ と共同制作したカッセル近郊 Helsa の Landgasthof König von Preußen 向けデモサイト。レストラン・ビアガーデン・10室のホテル客室、季節のメニュー、オンライン予約機能を搭載。',
  },
}

const tylersDesignerzCopy: DemoEntryCopy = {
  de: {
    badge: 'Demo-Site · Creator & Shop',
    title: 'Tylers Designerz / bapeboy069 – Creator Page & Webshop',
    description: 'Demo-Website für die Creator-Page und den Streetwear-Webshop von Tylers Designerz / bapeboy069: kuratierte Designer-Pieces, SS26-Kollektion, Lookbook, Warenkorb sowie integriertes Produkt-Admin-Panel.',
  },
  en: {
    badge: 'Demo Site · Creator & Shop',
    title: 'Tylers Designerz / bapeboy069 – Creator page & webshop',
    description: 'Demo website for the Tylers Designerz / bapeboy069 creator page and luxury streetwear webshop featuring curated designer pieces, SS26 collection, lookbook, shopping cart and built-in product admin panel.',
  },
  fr: {
    badge: 'Site démo · Créateur & Boutique',
    title: 'Tylers Designerz / bapeboy069 – Page créateur & boutique',
    description: 'Site démo pour la page créateur et la boutique streetwear de Tylers Designerz / bapeboy069 : pièces de créateurs sélectionnées, collection SS26, lookbook, panier et panneau d’administration produit intégré.',
  },
  ar: {
    badge: 'موقع تجريبي · صانع محتوى ومتجر',
    title: 'Tylers Designerz / bapeboy069 – صفحة صانع محتوى ومتجر',
    description: 'موقع تجريبي لصفحة صانع المحتوى ومتجر الأزياء الخاص بـ Tylers Designerz / bapeboy069، يضم قطعاً مختارة ومجموعة SS26 وكتالوج صور وسلة تسوق ولوحة إدارة منتجات مدمجة.',
  },
  th: {
    badge: 'เว็บไซต์เดโม · ครีเอเตอร์และร้านค้า',
    title: 'Tylers Designerz / bapeboy069 – หน้าครีเอเตอร์และเว็บช็อป',
    description: 'เว็บไซต์เดโมสำหรับหน้าครีเอเตอร์และร้านสตรีตแวร์ Tylers Designerz / bapeboy069 พร้อมคอลเลกชัน SS26 ลุคบุ๊ก ตะกร้าสินค้า และแผงจัดการสินค้าในตัว',
  },
  hi: {
    badge: 'डेमो साइट · क्रिएटर और शॉप',
    title: 'Tylers Designerz / bapeboy069 – क्रिएटर पेज और वेबशॉप',
    description: 'Tylers Designerz / bapeboy069 के क्रिएटर पेज और स्ट्रीटवियर वेबशॉप की डेमो वेबसाइट: क्यूरेटेड डिज़ाइनर पीस, SS26 कलेक्शन, लुकबुक, कार्ट और बिल्ट-इन प्रोडक्ट एडमिन पैनल के साथ।',
  },
  tr: {
    badge: 'Demo Site · Creator & Mağaza',
    title: 'Tylers Designerz / bapeboy069 – Creator sayfası & web mağazası',
    description: 'Tylers Designerz / bapeboy069 creator sayfası ve lüks streetwear web mağazası için demo site: seçkin tasarımcı parçaları, SS26 koleksiyonu, lookbook, sepet ve dahili ürün yönetim paneli.',
  },
  sq: {
    badge: 'Faqe demo · Krijues & Dyqan',
    title: 'Tylers Designerz / bapeboy069 – Faqe krijuesi & dyqan online',
    description: 'Faqe demo për faqen e krijuesit dhe dyqanin streetwear të Tylers Designerz / bapeboy069: veshje të kuruara dizajneri, koleksioni SS26, lookbook, shporta dhe paneli i integruar i administrimit të produkteve.',
  },
  ru: {
    badge: 'Демо-сайт · Креатор и магазин',
    title: 'Tylers Designerz / bapeboy069 – Страница креатора и магазин',
    description: 'Демо-сайт для страницы креатора и streetwear-магазина Tylers Designerz / bapeboy069: подборка дизайнерских вещей, коллекция SS26, лукбук, корзина и встроенная админ-панель товаров.',
  },
  es: {
    badge: 'Sitio demo · Creador y Tienda',
    title: 'Tylers Designerz / bapeboy069 – Página de creador y tienda',
    description: 'Sitio web demo para la página de creador y tienda streetwear de Tylers Designerz / bapeboy069: piezas seleccionadas de diseñador, colección SS26, lookbook, carrito y panel de administración de productos.',
  },
  it: {
    badge: 'Sito demo · Creator e Shop',
    title: 'Tylers Designerz / bapeboy069 – Pagina creator e webshop',
    description: 'Sito demo per la pagina creator e il webshop streetwear di Tylers Designerz / bapeboy069: capi di design selezionati, collezione SS26, lookbook, carrello e pannello admin prodotti integrato.',
  },
  uk: {
    badge: 'Демо-сайт · Креатор і магазин',
    title: 'Tylers Designerz / bapeboy069 – Сторінка креатора та магазин',
    description: 'Демо-сайт для сторінки креатора та streetwear-магазину Tylers Designerz / bapeboy069: добірка дизайнерських речей, колекція SS26, лукбук, кошик і вбудована адмін-панель товарів.',
  },
  el: {
    badge: 'Demo Site · Creator & Shop',
    title: 'Tylers Designerz / bapeboy069 – Σελίδα creator & webshop',
    description: 'Demo ιστοσελίδα για τη σελίδα creator και το streetwear webshop Tylers Designerz / bapeboy069: επιλεγμένα designer κομμάτια, συλλογή SS26, lookbook, καλάθι και ενσωματωμένο admin panel προϊόντων.',
  },
  pt: {
    badge: 'Site demo · Criador e Loja',
    title: 'Tylers Designerz / bapeboy069 – Página de criador e loja',
    description: 'Website demo para a página de criador e loja streetwear de Tylers Designerz / bapeboy069: peças de designer selecionadas, coleção SS26, lookbook, carrinho e painel de gestão de produtos integrado.',
  },
  zh: {
    badge: '演示站点 · 创作者与商城',
    title: 'Tylers Designerz / bapeboy069 – 创作者主页与网店',
    description: 'Tylers Designerz / bapeboy069 创作者主页与潮牌网店演示网站：涵盖精选设计师单品、SS26 系列、画册、购物车及内置商品管理后台。',
  },
  ja: {
    badge: 'デモサイト・クリエイター＆ショップ',
    title: 'Tylers Designerz / bapeboy069 – クリエイターページ＆ショップ',
    description: 'Tylers Designerz / bapeboy069 のクリエイターページ兼ストリートウェアショップのデモサイト。厳選デザイナーズアイテム、SS26コレクション、ルックブック、カート、商品管理パネルを搭載。',
  },
}

const awdDemoBadge: Record<Language, string> = {
  de: 'Demo-Site · E-Commerce',
  en: 'Demo Site · E-Commerce',
  fr: 'Site démo · E-Commerce',
  ar: 'موقع تجريبي · متجر إلكتروني',
  th: 'เว็บไซต์เดโม · อีคอมเมิร์ซ',
  hi: 'डेमो साइट · ई-कॉमर्स',
  tr: 'Demo Site · E-Ticaret',
  sq: 'Faqe demo · E-Commerce',
  ru: 'Демо-сайт · E-Commerce',
  es: 'Sitio demo · E-Commerce',
  it: 'Sito demo · E-Commerce',
  uk: 'Демо-сайт · E-Commerce',
  el: 'Demo Site · E-Commerce',
  pt: 'Site demo · E-Commerce',
  zh: '演示站点 · 电商',
  ja: 'デモサイト・EC',
}

const alSalamDemoBadge: Record<Language, string> = {
  de: 'Demo-Site · Non-Profit',
  en: 'Demo Site · Non-Profit',
  fr: 'Site démo · Non-Profit',
  ar: 'موقع تجريبي · غير ربحي',
  th: 'เว็บไซต์เดโม · ไม่แสวงหากำไร',
  hi: 'डेमो साइट · गैर-लाभकारी',
  tr: 'Demo Site · Kâr Amacı Gütmeyen',
  sq: 'Faqe demo · Jofitimprurëse',
  ru: 'Демо-сайт · НКО',
  es: 'Sitio demo · Sin fines de lucro',
  it: 'Sito demo · Non-Profit',
  uk: 'Демо-сайт · Неприбуткова',
  el: 'Demo Site · Non-Profit',
  pt: 'Site demo · Sem fins lucrativos',
  zh: '演示站点 · 公益捐赠',
  ja: 'デモサイト・非営利',
}

const mapLocalized = (copy: DemoEntryCopy, field: 'title' | 'description' | 'badge'): LocalizedText =>
  Object.fromEntries(supportedLanguages.map(language => [language, copy[language][field]]))

const fromWebsiteText = (key: string): LocalizedText =>
  Object.fromEntries(supportedLanguages.map(language => [language, websiteText(language, key)]))

export const demoPartnerProjects: DemoPartnerProject[] = [
  {
    id: 'gen-z-agency',
    title: mapLocalized(genZAgencyCopy, 'title'),
    description: mapLocalized(genZAgencyCopy, 'description'),
    badge: mapLocalized(genZAgencyCopy, 'badge'),
    url: 'https://www.naser-solutions.de/gen-z-agency',
    tags: ['Reels', 'Video', 'Social Media', 'Design'],
    image: '/projects/gen-z-agency.jpg',
    alt: 'Gen Z Agency – Yasin & Zein, Haze & Chill Café',
  },
  {
    id: 'kvp-helsa',
    title: mapLocalized(kvpHelsaCopy, 'title'),
    description: mapLocalized(kvpHelsaCopy, 'description'),
    badge: mapLocalized(kvpHelsaCopy, 'badge'),
    url: 'https://kvp-helsa.dovare.de/',
    tags: ['Demo-Site', 'DOVARÉ', 'Gastronomie & Hotel', 'Webdesign'],
    image: '/projects/kvp-helsa.jpg',
    alt: 'Landgasthof König von Preußen in Helsa – Demo-Website in Zusammenarbeit mit DOVARÉ',
    partner: westfalenHelpPartner,
  },
  {
    id: 'verdi-beta',
    title: mapLocalized(verdiBetaCopy, 'title'),
    description: mapLocalized(verdiBetaCopy, 'description'),
    badge: mapLocalized(verdiBetaCopy, 'badge'),
    url: 'https://verdi.naser-solutions.de/',
    tags: ['Demo-Site', 'Beta', 'Gastronomie', 'Webdesign'],
    image: '/projects/verdi-beta.jpg',
    alt: 'Ristorante Verdi Pizzeria in Hessisch Lichtenau – Aktuelle Demo-Website',
  },
  {
    id: 'casa-manolo',
    title: mapLocalized(casaManoloCopy, 'title'),
    description: mapLocalized(casaManoloCopy, 'description'),
    badge: mapLocalized(casaManoloCopy, 'badge'),
    url: 'https://casa-manolo.naser-solutions.de/',
    tags: ['Demo-Site', 'Gastronomie', 'OpenTable', 'Webdesign'],
    image: '/projects/casa-manolo.jpg',
    alt: 'Casa Manolo Segundo in Kassel – Spanisches Spezialitäten-Restaurant Demo-Website',
  },
  {
    id: 'bazar-kassel',
    title: { de: 'Basar Kassel', en: 'Basar Kassel' },
    description: { de: 'WhatsApp-Gruppen, lokale Veranstaltungen und Jobs an einem Ort.', en: 'Local WhatsApp groups, events and job listings in Kassel.' },
    badge: { de: 'Demo-Site · Community', en: 'Demo site · Community' },
    url: 'https://bazar-kassel.naser-solutions.de/',
    tags: ['Demo-Site', 'Community', 'Webdesign'],
    image: '/projects/bazar-kassel.jpg',
    alt: 'Basar Kassel – Website',
  },
  {
    id: 'moonrocks-hanau',
    title: { de: 'Moonrock’s Hanau', en: 'Moonrock’s Hanau' },
    description: { de: 'Die Lounge in Hanau mit Gaming-Bereich und digitaler Speisekarte.', en: 'Explore the Hanau lounge, gaming area and digital menu.' },
    badge: { de: 'Demo-Site · Lounge', en: 'Demo site · Lounge' },
    url: 'https://moonrocks-hanau.naser-solutions.de/',
    tags: ['Demo-Site', 'Lounge', 'Webdesign'],
    image: '/projects/moonrocks-hanau.jpg',
    alt: 'Moonrock’s Hanau – Website',
  },
  {
    id: 'sino-barbershop',
    title: { de: 'Sino Barbershop', en: 'Sino Barbershop' },
    description: { de: 'Schnitte und Preise im Überblick, mit Terminanfrage per WhatsApp.', en: 'Browse cuts and prices and request an appointment via WhatsApp.' },
    badge: { de: 'Demo-Site · Barbershop', en: 'Demo site · Barbershop' },
    url: 'https://sino-barbershop.naser-solutions.de/',
    tags: ['Demo-Site', 'Barbershop', 'Webdesign'],
    image: '/projects/sino-barbershop.jpg',
    alt: 'Sino Barbershop – Website',
  },
  {
    id: 'hijama-kassel',
    title: { de: 'Hijama Kassel', en: 'Hijama Kassel' },
    description: { de: 'Ablauf, Vorbereitung und Terminbuchung für traditionelles Schröpfen in Kassel.', en: 'A guide to traditional cupping in Kassel, from preparation to booking.' },
    badge: { de: 'Demo-Site · Hijama', en: 'Demo site · Hijama' },
    url: 'https://hijama-kassel.naser-solutions.de/',
    tags: ['Demo-Site', 'Hijama', 'Webdesign'],
    image: '/projects/hijama-kassel.jpg',
    alt: 'Hijama Kassel – Website',
  },
  {
    id: 'orchidee',
    title: { de: 'Orchidee Luxus Parfüms', en: 'Orchidee Luxus Parfüms' },
    description: { de: 'Oud, Weihrauch und Parfüms aus Dubai im Aschaffenburger Sortiment entdecken.', en: 'Discover oud, incense and perfumes from Dubai in Aschaffenburg.' },
    badge: { de: 'Demo-Site · Parfum', en: 'Demo site · Parfum' },
    url: 'https://orchidee.naser-solutions.de/',
    tags: ['Demo-Site', 'Parfum', 'Webdesign'],
    image: '/projects/orchidee.jpg',
    alt: 'Orchidee Luxus Parfüms – Website',
  },
  {
    id: 'm47-salon',
    title: { de: 'M47 Salon Kassel', en: 'M47 Salon Kassel' },
    description: { de: 'Ein Blick in den Kasseler Salon, seine Leistungen und das Team.', en: 'Meet the Kassel salon team and explore its services.' },
    badge: { de: 'Demo-Site · Salon', en: 'Demo site · Salon' },
    url: 'https://m47-salon.naser-solutions.de/',
    tags: ['Demo-Site', 'Salon', 'Webdesign'],
    image: '/projects/m47-salon.jpg',
    alt: 'M47 Salon Kassel – Website',
  },
  {
    id: 'anyas-glambar',
    title: mapLocalized(anyasGlambarCopy, 'title'),
    description: mapLocalized(anyasGlambarCopy, 'description'),
    badge: mapLocalized(anyasGlambarCopy, 'badge'),
    url: 'https://anyas-glambar.naser-solutions.de/',
    tags: ['Demo-Site', 'Beauty & Academy', 'Mannheim', 'Webdesign'],
    image: '/projects/anyas-glambar.jpg',
    alt: 'Anyas Glambar Mannheim – Beauty Studio & Wimpern Academy Demo-Website',
  },
  {
    id: 'four-twenty-offenbach',
    title: mapLocalized(fourTwentyOffenbachCopy, 'title'),
    description: mapLocalized(fourTwentyOffenbachCopy, 'description'),
    badge: mapLocalized(fourTwentyOffenbachCopy, 'badge'),
    url: 'https://420-offenbach.naser-solutions.de/',
    tags: ['Demo-Site', 'Lounge', 'Offenbach', 'Webdesign'],
    image: '/projects/four-twenty-offenbach.jpg',
    alt: 'Four Twenty 420 Premium Lounge in Offenbach am Main – Demo-Website',
  },
  {
    id: 'hazy-days-offenbach',
    title: mapLocalized(hazyDaysOffenbachCopy, 'title'),
    description: mapLocalized(hazyDaysOffenbachCopy, 'description'),
    badge: mapLocalized(hazyDaysOffenbachCopy, 'badge'),
    url: 'https://hazy-days.naser-solutions.de/',
    tags: ['Demo-Site', 'Lounge & Gaming', 'Offenbach', 'Webdesign'],
    image: '/projects/hazy-days-offenbach.jpg',
    alt: "Haze'y Days Offenbach – Lounge, PS5 Gaming & DocNow24 Demo-Website",
  },
  {
    id: 'tylers-designerz',
    title: mapLocalized(tylersDesignerzCopy, 'title'),
    description: mapLocalized(tylersDesignerzCopy, 'description'),
    badge: mapLocalized(tylersDesignerzCopy, 'badge'),
    url: 'https://www.tylers-designers.de/',
    tags: ['Demo-Site', 'Webshop', 'Streetwear', 'Fashion', 'Webdesign'],
    image: '/projects/tylers-designerz.jpg',
    alt: 'Tylers Designers – Streetwear Webshop (tylers-designers.de)',
  },
  {
    id: 'awd-shop',
    title: fromWebsiteText('projects.luxury.title'),
    description: fromWebsiteText('projects.luxury.description'),
    badge: awdDemoBadge,
    url: 'https://v0-luxury-street-chic-website.vercel.app/',
    tags: ['Demo-Site', 'Fashion', 'E-Commerce', 'AWD'],
    image: '/projects/awd-shop.jpg',
    alt: 'AWD Shop – Fashion E-Commerce Demo-Website',
  },
  {
    id: 'al-salam',
    title: fromWebsiteText('projects.donation.title'),
    description: fromWebsiteText('projects.donation.description'),
    badge: alSalamDemoBadge,
    url: 'https://v0-donation-website-for-al-salam.vercel.app/',
    tags: ['Demo-Site', 'Charity', 'Donation', 'Non-Profit'],
    image: '/projects/al-salam.jpg',
    alt: 'Spendenseite Al Salam – Non-Profit Demo-Website',
  },
  {
    id: 'dovare',
    title: mapLocalized(dovareCopy, 'title'),
    description: mapLocalized(dovareCopy, 'description'),
    badge: mapLocalized(dovareCopy, 'badge'),
    url: 'https://www.dovare.de/',
    tags: ['Partner', 'Im Aufbau', 'Projektarbeit', 'Webdesign'],
    image: '/projects/dovare.jpg',
    alt: 'DOVARÉ – Partner-Agentur für Webdesign & digitale Markenauftritte',
  },
  {
    id: 'nextstep-agency',
    title: mapLocalized(nextstepCopy, 'title'),
    description: mapLocalized(nextstepCopy, 'description'),
    badge: mapLocalized(nextstepCopy, 'badge'),
    url: 'https://www.nextstepagency.de/',
    tags: ['Partner', 'Creator Management', 'Projektarbeit', 'Influencer Marketing'],
    image: '/projects/nextstep-agency.jpg',
    alt: 'NEXTSTEP Agency – Partner für Creator & Talent Management',
  },
]
