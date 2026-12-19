/* افهم معايير — بيانات المنصة الأساسية
   إضافة معيار جديد: ضيف كارت هنا، وضيف ملف data-<slug>.js بينده registerStandard،
   وضيف سطر <script> في index.html. مفيش أي حاجة تانية تتعمل. */

window.CONTENT = {};
window.registerStandard = function (slug, obj) { window.CONTENT[slug] = obj; };

window.PLATFORM = {
  brand: "افهم معايير",
  owner: "أشرف حسونة — محاسب عام، أودو إمبلمنتور",
  ownerNameAr: "أشرف حسونة",
  ownerShort: "أشرف حسونة — محاسب عام",
  ownerEn: "Ashraf Hassuna — General Accountant",
  ownerNameEn: "Ashraf Hassuna",
  ownerRoleEn: "General Accountant - Odoo Implementor",

  /* روابط التواصل في الفوتر — نفس ترتيب وأيقونات تطبيق عمالي.
     whatsapp رقم بالكامل، وemail عنوان بريد، والاتنين بيتحولوا لرابط في app.js */
  social: {
    linkedin: "https://www.linkedin.com/in/ashrafhassuna",
    facebook: "https://www.facebook.com/Ashraf.hassuna",
    whatsapp: "201027645929",
    email: "ashraf.hassunaa@gmail.com"
  },

  /* ملف المصدر الرسمي لكل معيار — البند بيلاقي ملفه من رقمه (IFRS 15 / IAS 2) */
  sources: {
    "IAS 2": "https://www.endorsement-board.uk/documents/110/IAS_2_-_Inventories_2025.pdf",
    "IFRS 15": "https://www.endorsement-board.uk/documents/101/IFRS_15_-_Revenue_from_Contracts_with_Customers_2025.pdf"
  },

  /* المصدر الرسمي للنصوص — واحد لكل المعايير، وبيتكرر في كل بند */
  source: {
    name: "UK-adopted IAS 2 (2025)",
    body: "UK Endorsement Board",
    line: "النصوص من المعيار المعتمد في المملكة المتحدة، إصدار 2025. الصفحات المذكورة هي صفحات ملف الـ PDF الرسمي.",
    pdf: "https://www.endorsement-board.uk/documents/110/IAS_2_-_Inventories_2025.pdf",
    ifrs: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
    eurlex: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02008R1126-20230101",
    note: "أرقام الصفحات هي صفحات ملف الـ PDF المعتمد. مفيش أي شرح من طرف تالت في نصوص البنود: النص الإنجليزي كله من المصدر الرسمي."
  },

  /* ترتيب المعايير على الصفحة الرئيسية. status: ready = جاهز، soon = قادم */
  standards: [
    {
      slug: "ias2",
      code: "IAS 2",
      ar: "المخزون",
      navAr: "المخزون",
      navEn: "Inventories",
      en: "Inventories",
      status: "ready",
      episodes: 6,
      blurb: "من تعريف المخزون لحد الإفصاح: التكلفة، التحويل، صافي القيمة البيعية، معادلات التكلفة، والاعتراف كمصروف."
    },
    {
      slug: "ias16",
      code: "IAS 16",
      ar: "الأصول الثابتة",
      en: "Property, Plant and Equipment",
      status: "soon",
      order: 2,
      blurb: "الاعتراف والتكلفة الأولية، الإهلاك، إعادة التقييم، ووقف الاعتراف."
    },
    {
      slug: "ifrs15",
      code: "IFRS 15",
      ar: "الإيراد من العقود مع العملاء",
      navAr: "الإيراد",
      navEn: "Revenue",
      en: "Revenue from Contracts with Customers",
      status: "ready",
      episodes: 6,
      blurb: "خطوات الاعتراف الخمسة، التزامات الأداء، توزيع سعر المعاملة، وتوقيت الاعتراف."
    },
    {
      slug: "ifrs18",
      code: "IFRS 18",
      ar: "العرض والإفصاح في القوائم المالية",
      navAr: "العرض",
      navEn: "Presentation",
      en: "Presentation and Disclosure in Financial Statements",
      status: "ready",
      episodes: 9,
      blurb: "خمس تصنيفات وثلاث نتائج جزئية في قائمة الأرباح والخسائر، ومقاييس الإدارة، والقوائم الباقية."
    },
    {
      slug: "ias37",
      code: "IAS 37",
      ar: "المخصصات والالتزامات المحتملة والأصول المحتملة",
      en: "Provisions, Contingent Liabilities and Contingent Assets",
      status: "soon",
      order: 4,
      blurb: "متى يبقى الالتزام مخصص، القياس بأفضل تقدير، والالتزامات المحتملة."
    },
    {
      slug: "ifrs9",
      code: "IFRS 9",
      ar: "الأدوات المالية",
      en: "Financial Instruments",
      status: "soon",
      order: 5,
      blurb: "التصنيف والقياس، خسائر الائتمان المتوقعة، والتحوط."
    }
  ]
};
