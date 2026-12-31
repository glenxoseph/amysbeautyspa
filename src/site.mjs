// ============================================================
//  Site-wide facts. Change these first when the shop's details change.
// ============================================================
export const site = {
  domain: "https://amysbeautyspa.com",
  name: "Amy's Beauty Spa",
  // Shown as "text us" (sms:) links everywhere, never as a call link. Booking requests go here too.
  phoneDisplay: "(604) 616-8672",
  phoneTel: "+16046168672",
  // Address of the SMS sender (worker/, see README). The booking form posts here and the sender
  // texts the shop. Required: without it the form can only show an error.
  bookingEndpoint: "https://amysbeautyspa-booking.amysbeautyspaamysbeautyspaamysbeautyspa.workers.dev",
  // The QR is the owner's WeChat contact card (u.wechat.com link).
  // Drop the QR image at static/img/wechat-qr.png (square, ~600px). Shown when present.
  wechatQr: "img/wechat-qr.png",
  address: {
    street: "7780 Royal Oak Ave",
    city: "Burnaby",
    region: "BC",
    postal: "V5J 4K4",
    country: "CA",
  },
  geo: { lat: 49.21328695715736, lng: -122.98829661597544 },
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Amy%27s+Beauty+Spa%2C+7780+Royal+Oak+Ave%2C+Burnaby%2C+BC",
  mapsEmbed:
    "https://www.google.com/maps?q=Amy%27s+Beauty+Spa,+7780+Royal+Oak+Ave,+Burnaby,+BC&z=15&output=embed",
  timeZone: "America/Vancouver",
  // 0 = Sunday. [open, close] in 24h; null = closed. Closed Thursdays.
  hours: [[10, 20], [10, 20], [10, 20], [10, 20], null, [10, 20], [10, 20]],
  // Also closed on all B.C. statutory holidays (dates computed in build.mjs).
  closedOnStatHolidays: true,
};

// ============================================================
//  Languages. Codes match the old site's URLs (/en, /sc, /hk, /tc).
// ============================================================
export const langs = [
  { code: "en", htmlLang: "en", label: "English" },
  { code: "sc", htmlLang: "zh-Hans", label: "简体中文" },
  { code: "hk", htmlLang: "zh-Hant-HK", label: "繁體中文（港澳）" },
  { code: "tc", htmlLang: "zh-Hant-TW", label: "繁體中文（台灣）" },
];

// ============================================================
//  UI strings
// ============================================================
export const t = {
  brandLine: { en: "Advanced Aesthetics & Skincare · Burnaby", sc: "科技美容 · 专业护肤 · 本拿比", hk: "科技美容 · 專業護膚 · 本拿比", tc: "科技美容 · 專業護膚 · 本拿比" },

  nav: {
    home: { en: "Home", sc: "首页", hk: "首頁", tc: "首頁" },
    treatments: { en: "Treatments", sc: "服务项目", hk: "服務項目", tc: "服務項目" },
    about: { en: "About Us", sc: "关于我们", hk: "關於我們", tc: "關於我們" },
    promotions: { en: "Promotions", sc: "最新优惠", hk: "最新優惠", tc: "最新優惠" },
    gallery: { en: "Gallery", sc: "效果展示", hk: "效果展示", tc: "效果展示" },
    contact: { en: "Contact", sc: "联系我们", hk: "聯絡我們", tc: "聯絡我們" },
    book: { en: "Book Now", sc: "立即预约", hk: "立即預約", tc: "立即預約" },
    menu: { en: "Menu", sc: "菜单", hk: "選單", tc: "選單" },
    language: { en: "Language", sc: "语言", hk: "語言", tc: "語言" },
  },

  meta: {
    home: {
      title: { en: "Amy's Beauty Spa | Advanced Aesthetics & Skincare in Burnaby", sc: "Amy's Beauty Spa | 本拿比科技美容与专业护肤", hk: "Amy's Beauty Spa | 本拿比科技美容與專業護膚", tc: "Amy's Beauty Spa | 本拿比科技美容與專業護膚" },
      desc: { en: "Over 11 years of beauty and skincare in Burnaby, BC. Thermage FLX, HydraFacial, IPL, TEO skin hydration, facials and body treatments. Book online, by WeChat or by text message.", sc: "扎根本拿比十一年以上的美容护肤中心。提供热玛吉、海菲秀、光子嫩肤、泰奥水光、面部及身体护理。欢迎在线、微信或短信预约。", hk: "扎根本拿比十一年以上的美容護膚中心。提供熱瑪吉、水飛梭、光子嫩膚、泰奧水光、面部及身體護理。歡迎網上、微信或短訊預約。", tc: "深耕本拿比十一年以上的美容護膚中心。提供鳳凰電波、海菲秀、脈衝光、泰奧水光、臉部及身體護理。歡迎線上、微信或簡訊預約。" },
    },
    treatments: { title: { en: "Treatments", sc: "服务项目", hk: "服務項目", tc: "服務項目" } },
    about: { title: { en: "About Us", sc: "关于我们", hk: "關於我們", tc: "關於我們" } },
    promotions: { title: { en: "Promotions", sc: "最新优惠", hk: "最新優惠", tc: "最新優惠" } },
    gallery: { title: { en: "Gallery", sc: "效果展示", hk: "效果展示", tc: "效果展示" } },
    book: { title: { en: "Book an Appointment", sc: "在线预约", hk: "網上預約", tc: "線上預約" } },
    contact: { title: { en: "Contact & Booking", sc: "联系与预约", hk: "聯絡與預約", tc: "聯絡與預約" } },
  },

  hero: {
    eyebrow: { en: "Amy's Beauty Spa · Burnaby, BC", sc: "Amy's Beauty Spa · 本拿比", hk: "Amy's Beauty Spa · 本拿比", tc: "Amy's Beauty Spa · 本拿比" },
    title1: { en: "Timeless Beauty.", sc: "以科技焕美，", hk: "以科技煥美，", tc: "以科技煥美，" },
    title2: { en: "Advanced Technology.", sc: "让美丽历久弥新", hk: "讓美麗歷久彌新", tc: "讓美麗歷久彌新" },
    sub: { en: "Over a decade of excellence in beauty and advanced skincare — personalized treatments in a calm, professional setting.", sc: "十一年以上专业美容经验，结合先进美容仪器与个性化护理方案，在舒适专业的环境中，为您焕发自然光彩。", hk: "十一年以上專業美容經驗，結合先進美容儀器與個人化護理方案，在舒適專業的環境中，為您煥發自然光彩。", tc: "十一年以上專業美容經驗，結合先進美容儀器與個人化護理方案，在舒適專業的環境中，為您煥發自然光采。" },
    cta: { en: "Book Your Consultation", sc: "预约专业咨询", hk: "預約專業諮詢", tc: "預約專業諮詢" },
    cta2: { en: "Explore Treatments", sc: "浏览服务项目", hk: "瀏覽服務項目", tc: "瀏覽服務項目" },
  },

  signature: {
    title: { en: "Signature Treatments", sc: "明星项目", hk: "明星項目", tc: "明星項目" },
    sub: { en: "Our most-requested technologies, each tailored to your skin.", sc: "最受顾客欢迎的科技护理，按您的肤质度身定制。", hk: "最受顧客歡迎的科技護理，按您的膚質度身訂造。", tc: "最受顧客歡迎的科技療程，依您的膚質量身打造。" },
    all: { en: "View all treatments", sc: "查看全部项目", hk: "查看全部項目", tc: "查看全部項目" },
  },

  why: {
    title: { en: "Why Choose Us", sc: "核心优势", hk: "核心優勢", tc: "核心優勢" },
    items: [
      { icon: "award", title: { en: "11+ Years", sc: "11年以上", hk: "11年以上", tc: "11年以上" }, text: { en: "More than a decade of dedication to beauty and skincare in Burnaby.", sc: "十一年以上本地专业美容护理经验。", hk: "十一年以上本地專業美容護理經驗。", tc: "十一年以上在地專業美容護理經驗。" } },
      { icon: "spark", title: { en: "Advanced Technology", sc: "先进科技", hk: "先進科技", tc: "先進科技" }, text: { en: "Modern treatment devices selected to support a range of skin goals.", sc: "引进先进美容仪器，满足不同肌肤需求。", hk: "引進先進美容儀器，滿足不同肌膚需要。", tc: "引進先進美容儀器，滿足不同肌膚需求。" } },
      { icon: "team", title: { en: "Professional Team", sc: "专业团队", hk: "專業團隊", tc: "專業團隊" }, text: { en: "Experienced, attentive practitioners who take time to listen.", sc: "经验丰富的专业团队，用心倾听每位顾客。", hk: "經驗豐富的專業團隊，用心聆聽每位顧客。", tc: "經驗豐富的專業團隊，用心傾聽每位顧客。" } },
      { icon: "heart", title: { en: "Personalized Care", sc: "个性化护理", hk: "個人化護理", tc: "客製化護理" }, text: { en: "Treatment plans built around your skin, comfort and goals.", sc: "根据个人肤质与需求，定制专属护理方案。", hk: "按個人膚質與需要，度身訂造護理方案。", tc: "依個人膚質與需求，量身規劃護理方案。" } },
    ],
  },

  story: {
    eyebrow: { en: "Our Story", sc: "品牌故事", hk: "品牌故事", tc: "品牌故事" },
    title: { en: "Over a Decade of Beauty & Care in Burnaby", sc: "十余年，专注本拿比的美丽与呵护", hk: "十多年，專注本拿比的美麗與呵護", tc: "十多年，專注本拿比的美麗與呵護" },
    more: { en: "Read our story", sc: "了解更多", hk: "了解更多", tc: "了解更多" },
  },

  cta: {
    title: { en: "Your Beauty Journey Starts Here", sc: "您的美丽旅程，从这里开始", hk: "您的美麗旅程，從這裡開始", tc: "您的美麗旅程，從這裡開始" },
    text: { en: "Book online, or message us on WeChat or by text. We'll recommend a plan that suits your skin.", sc: "在线预约，或通过微信、短信联系我们，\n我们将为您推荐最适合的护理方案。", hk: "網上預約，或透過微信、短訊聯絡我們，\n我們會為您推薦最適合的護理方案。", tc: "線上預約，或透過微信、簡訊聯絡我們，\n我們將為您推薦最適合的護理方案。" },
    contact: { en: "Contact Us", sc: "联系我们", hk: "聯絡我們", tc: "聯絡我們" },
  },

  treatmentsPage: {
    title: { en: "Treatments", sc: "服务项目", hk: "服務項目", tc: "服務項目" },
    intro: { en: "From advanced aesthetic technology to classic facial and body care.", sc: "从科技医美到经典面部与身体护理。", hk: "由科技醫美到經典面部及身體護理。", tc: "從科技醫美到經典臉部與身體護理。" },
    pricing: { en: "Pricing depends on your consultation and treatment plan — ask us on WeChat or by text message.", sc: "价格根据咨询结果和护理方案而定，欢迎微信或短信查询。", hk: "價錢按諮詢結果及護理方案而定，歡迎微信或短訊查詢。", tc: "價格依諮詢結果與療程規劃而定，歡迎微信或簡訊洽詢。" },
  },

  aboutPage: {
    title: { en: "About Us", sc: "关于我们", hk: "關於我們", tc: "關於我們" },
    // TODO(client): review the story text below.
    p1: { en: "For more than eleven years, Amy's Beauty Spa has welcomed clients from Burnaby and across Greater Vancouver into a calm, caring space dedicated to healthy, radiant skin.", sc: "十一年多来，Amy's Beauty Spa 一直为本拿比及大温哥华地区的顾客，提供一个安心、舒适、专注于健康美丽肌肤的空间。", hk: "十一年多以來，Amy's Beauty Spa 一直為本拿比及大溫哥華地區的顧客，提供一個安心、舒適、專注於健康亮麗肌膚的空間。", tc: "十一年多來，Amy's Beauty Spa 一直為本拿比及大溫哥華地區的顧客，提供一個安心、舒適、專注於健康亮麗肌膚的空間。" },
    p2: { en: "We combine proven traditional care — facials, body treatments and wellness therapies — with advanced beauty technology such as Thermage FLX, HydraFacial, IPL and TEO skin hydration.", sc: "我们将经典的面部护理、身体护理与养生疗法，与热玛吉、海菲秀、光子嫩肤、泰奥水光等先进美容科技相结合。", hk: "我們將經典的面部護理、身體護理與養生療法，與熱瑪吉、水飛梭、光子嫩膚、泰奧水光等先進美容科技相結合。", tc: "我們將經典的臉部護理、身體護理與養生療法，與鳳凰電波、海菲秀、脈衝光、泰奧水光等先進美容科技相結合。" },
    p3: { en: "Every client is different. That's why each visit starts with listening — to your skin concerns, your comfort and your goals — so we can recommend a plan that's genuinely right for you.", sc: "每位顾客都是独一无二的。因此，每一次护理都从倾听开始——了解您的肌肤状况、感受与期望，再为您制定真正适合的方案。", hk: "每位顧客都是獨一無二的。因此，每一次護理都由聆聽開始——了解您的肌膚狀況、感受與期望，再為您制定真正適合的方案。", tc: "每位顧客都是獨一無二的。因此，每一次護理都從傾聽開始——了解您的肌膚狀況、感受與期望，再為您規劃真正適合的方案。" },
    valuesTitle: { en: "What We Believe", sc: "我们的理念", hk: "我們的理念", tc: "我們的理念" },
  },

  promotionsPage: {
    title: { en: "Promotions", sc: "最新优惠", hk: "最新優惠", tc: "最新優惠" },
    intro: { en: "Seasonal specials and new-client packages.", sc: "季节限定优惠与新客体验套餐。", hk: "季節限定優惠與新客體驗套餐。", tc: "季節限定優惠與新客體驗方案。" },
    empty: { en: "Our latest seasonal offers and new-client packages are shared on WeChat first. Add us on WeChat to receive them.", sc: "最新的季节优惠和新客体验套餐会第一时间在微信发布，\n欢迎添加微信获取。", hk: "最新的季節優惠及新客體驗套餐會第一時間在微信發佈，\n歡迎加微信獲取。", tc: "最新的季節優惠與新客體驗方案會第一時間在微信發布，\n歡迎加微信取得。" },
    until: { en: "Valid until", sc: "有效期至", hk: "有效期至", tc: "有效期限至" },
  },

  galleryPage: {
    title: { en: "Gallery", sc: "效果展示", hk: "效果展示", tc: "效果展示" },
    intro: { en: "Our space, our equipment, and results shared with our clients' permission.", sc: "店内环境、仪器设备，以及经顾客授权分享的护理效果。", hk: "店內環境、儀器設備，以及經顧客授權分享的護理效果。", tc: "店內環境、儀器設備，以及經顧客授權分享的護理成果。" },
    empty: { en: "New photos are on the way. Visit us in person, or ask on WeChat to see results for a specific treatment.", sc: "新照片即将上线。欢迎到店参观，或通过微信咨询特定项目的效果。", hk: "新相片即將上載。歡迎到店參觀，或透過微信查詢個別項目的效果。", tc: "新照片即將上線。歡迎到店參觀，或透過微信詢問特定療程的成果。" },
    note: { en: "Individual results vary.", sc: "效果因人而异。", hk: "效果因人而異。", tc: "效果因人而異。" },
  },

  contactPage: {
    title: { en: "Contact & Booking", sc: "联系与预约", hk: "聯絡與預約", tc: "聯絡與預約" },
    intro: { en: "We take bookings online, by WeChat and by text message, so we can understand your needs and arrange the right practitioner and time for you.", sc: "我们接受在线、微信和短信预约，以便了解您的需求，为您安排合适的美容师和时间。", hk: "我們接受網上、微信及短訊預約，以便了解您的需要，為您安排合適的美容師及時間。", tc: "我們接受線上、微信與簡訊預約，以便了解您的需求，為您安排合適的美容師與時段。" },
    bookTitle: { en: "How to Book", sc: "预约方式", hk: "預約方式", tc: "預約方式" },
    wechat: { en: "WeChat", sc: "微信", hk: "微信", tc: "微信" },
    wechatScan: { en: "Scan to add us on WeChat", sc: "扫码添加微信", hk: "掃碼加微信", tc: "掃碼加入微信" },
    qrEnlarge: { en: "View larger", sc: "查看大图", hk: "查看大圖", tc: "查看大圖" },
    close: { en: "Close", sc: "关闭", hk: "關閉", tc: "關閉" },
    text: { en: "Text us", sc: "发短信", hk: "發短訊", tc: "傳簡訊" },
    hoursTitle: { en: "Opening Hours", sc: "营业时间", hk: "營業時間", tc: "營業時間" },
    addressTitle: { en: "Address", sc: "地址", hk: "地址", tc: "地址" },
    directions: { en: "Get directions", sc: "导航前往", hk: "路線導航", tc: "路線導航" },
    steps: [
      { en: "Book online, add us on WeChat or send us a text message.", sc: "在线预约、添加微信或发短信给我们。", hk: "網上預約、加微信或發短訊給我們。", tc: "線上預約、加微信或傳簡訊給我們。" },
      { en: "Tell us the treatment you're interested in and your preferred time.", sc: "告诉我们您感兴趣的项目和方便的时间。", hk: "告訴我們您感興趣的項目及方便的時間。", tc: "告訴我們您有興趣的療程與方便的時段。" },
      { en: "We'll confirm your appointment and any preparation needed.", sc: "我们会为您确认预约及护理前注意事项。", hk: "我們會為您確認預約及護理前注意事項。", tc: "我們會為您確認預約與療程前注意事項。" },
    ],
  },

  bookPage: {
    title: { en: "Book an Appointment", sc: "在线预约", hk: "網上預約", tc: "線上預約" },
    intro: { en: "Tell us what you'd like and when you're free. We'll get back to you to confirm the time.", sc: "告诉我们您想做的项目和方便的时间，\n我们会联系您确认预约。", hk: "告訴我們您想做的項目及方便的時間，\n我們會聯絡您確認預約。", tc: "告訴我們您想做的療程與方便的時段，\n我們會聯絡您確認預約。" },
    first: { en: "First name", sc: "名字", hk: "名字", tc: "名字" },
    last: { en: "Last name", sc: "姓氏", hk: "姓氏", tc: "姓氏" },
    phone: { en: "Phone", sc: "电话", hk: "電話", tc: "電話" },
    treatment: { en: "Treatment", sc: "想做的项目", hk: "想做的項目", tc: "想做的療程" },
    choose: { en: "Please choose", sc: "请选择", hk: "請選擇", tc: "請選擇" },
    days: { en: "Which days are you free?", sc: "一周里哪天有空？", hk: "一星期裡哪天有空？", tc: "一週裡哪天有空？" },
    daysHint: { en: "Choose all that suit you. We're closed on Thursdays.", sc: "可多选。周四休息。", hk: "可多選。星期四休息。", tc: "可複選。週四公休。" },
    times: { en: "What time of day?", sc: "什么时段方便？", hk: "什麼時段方便？", tc: "什麼時段方便？" },
    timeOptions: [
      { hours: "10:00 – 12:00", name: { en: "Morning", sc: "上午", hk: "上午", tc: "上午" } },
      { hours: "12:00 – 17:00", name: { en: "Afternoon", sc: "下午", hk: "下午", tc: "下午" } },
      { hours: "17:00 – 20:00", name: { en: "Evening", sc: "晚上", hk: "晚上", tc: "晚上" } },
    ],
    message: { en: "Anything else you'd like to tell us? (optional)", sc: "还有什么想告诉我们的？（选填）", hk: "還有什麼想告訴我們？（選填）", tc: "還有什麼想告訴我們的？（選填）" },
    submit: { en: "Submit", sc: "提交预约", hk: "提交預約", tc: "送出預約" },
    noscript: { en: "This form needs JavaScript. Please text us instead:", sc: "此表单需要启用 JavaScript，您也可以直接发短信给我们：", hk: "此表格需要啟用 JavaScript，您也可以直接發短訊給我們：", tc: "此表單需要啟用 JavaScript，您也可以直接傳簡訊給我們：" },
    // Used by static/js/main.js
    ui: {
      required: { en: "Please fill this in.", sc: "请填写此项。", hk: "請填寫此項。", tc: "請填寫此欄。" },
      pick: { en: "Please choose at least one.", sc: "请至少选择一项。", hk: "請至少選擇一項。", tc: "請至少選擇一項。" },
      badPhone: { en: "Please check the phone number.", sc: "请检查电话号码。", hk: "請檢查電話號碼。", tc: "請檢查電話號碼。" },
      sending: { en: "Sending…", sc: "正在发送…", hk: "正在傳送…", tc: "正在傳送…" },
      sentTitle: { en: "Thank you! We've received your request.", sc: "谢谢！我们已收到您的预约请求。", hk: "多謝！我們已收到您的預約請求。", tc: "謝謝！我們已收到您的預約需求。" },
      sentText: { en: "We'll contact you to confirm the time.", sc: "我们会联系您确认时间。", hk: "我們會聯絡您確認時間。", tc: "我們會聯絡您確認時間。" },
      failTitle: { en: "Your request wasn't sent", sc: "预约没有发送成功", hk: "預約未能傳送", tc: "預約未能送出" },
      failText: { en: "Please try again in a moment, or text us at {phone}. What you entered is still in the form.", sc: "请稍后再试，或发短信到 {phone} 联系我们。您填写的内容还在表单里。", hk: "請稍後再試，或發短訊至 {phone} 聯絡我們。您填寫的內容仍在表格內。", tc: "請稍後再試，或傳簡訊至 {phone} 聯絡我們。您填寫的內容仍在表單中。" },
    },
  },

  days: {
    en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    sc: ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
    hk: ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"],
    tc: ["週日", "週一", "週二", "週三", "週四", "週五", "週六"],
  },
  monWed: { en: "Mon – Wed", sc: "周一至周三", hk: "星期一至三", tc: "週一至週三" },
  thursday: { en: "Thursday", sc: "周四", hk: "星期四", tc: "週四" },
  friSun: { en: "Fri – Sun", sc: "周五至周日", hk: "星期五至日", tc: "週五至週日" },
  statHolidays: { en: "B.C. statutory holidays", sc: "BC省法定节假日", hk: "BC省法定假期", tc: "BC省國定假日" },
  closed: { en: "Closed", sc: "休息", hk: "休息", tc: "公休" },
  status: {
    open: { en: "Open now", sc: "营业中", hk: "營業中", tc: "營業中" },
    closed: { en: "Closed now", sc: "休息中", hk: "休息中", tc: "休息中" },
    soon: { en: "Opening soon", sc: "即将营业", hk: "即將營業", tc: "即將營業" },
    closing: { en: "Closing soon", sc: "即将打烊", hk: "即將關門", tc: "即將打烊" },
    holiday: { en: "Closed for the statutory holiday", sc: "法定节假日休息", hk: "法定假期休息", tc: "國定假日公休" },
    // Shown after "Closing soon" / "Closed now": {when} is today, tomorrow or a dated day, {time} the opening hour.
    reopen: { en: "Reopens {when} at {time}", sc: "{when}{time}继续营业", hk: "{when}{time}照常營業", tc: "{when}{time}繼續營業" },
    opensToday: { en: "Opens today at {time}", sc: "今日{time}开始营业", hk: "今日{time}開始營業", tc: "今天{time}開始營業" },
    tomorrow: { en: "tomorrow", sc: "明日", hk: "明日", tc: "明天" },
    dated: { en: "{weekday}, {month} {day}", sc: "{weekday}（{m}月{day}日）", hk: "{weekday}（{m}月{day}日）", tc: "{weekday}（{m}月{day}日）" },
    hour: { en: "{h12} {ampm}", sc: "{h}点", hk: "{h}點", tc: "{h}點" },
  },

  footer: {
    rights: { en: "All rights reserved.", sc: "版权所有。", hk: "版權所有。", tc: "版權所有。" },
  },

  notFound: {
    title: { en: "Page not found", sc: "页面未找到", hk: "找不到頁面", tc: "找不到頁面" },
    back: { en: "Back to home", sc: "返回首页", hk: "返回首頁", tc: "返回首頁" },
  },
};

// ============================================================
//  Treatments. `img` is optional: put a photo in static/img/treatments/
//  and set img: "img/treatments/xxx.jpg" — until then a styled card is shown.
// ============================================================
export const categories = [
  { id: "aesthetics", name: { en: "Advanced Aesthetics", sc: "科技医美", hk: "科技醫美", tc: "科技醫美" }, text: { en: "Device-based treatments for firmness, tone, texture and hydration.", sc: "以先进仪器改善肌肤紧致度、肤色、肤质与水润度。", hk: "以先進儀器改善肌膚緊緻度、膚色、膚質及水潤度。", tc: "以先進儀器改善肌膚緊緻度、膚色、膚質與保濕度。" } },
  { id: "facial", name: { en: "Facial Treatments", sc: "面部护理", hk: "面部護理", tc: "臉部護理" }, text: { en: "Professional facials using trusted skincare lines.", sc: "采用专业护肤品牌的面部护理。", hk: "採用專業護膚品牌的面部護理。", tc: "採用專業保養品牌的臉部護理。" } },
  { id: "body", name: { en: "Body & Wellness", sc: "身体护理", hk: "身體護理", tc: "身體護理" }, text: { en: "Relaxing body and wellness therapies for comfort and self-care.", sc: "舒缓身心的身体与养生护理。", hk: "舒緩身心的身體及養生護理。", tc: "舒緩身心的身體與養生護理。" } },
];

export const treatments = [
  // ---- Advanced Aesthetics ----
  {
    id: "thermage", img: "img/treatments/thermage.jpg", cat: "aesthetics", signature: true,
    name: { en: "Thermage FLX", sc: "第五代热玛吉 Thermage FLX", hk: "第五代熱瑪吉 Thermage FLX", tc: "第五代鳳凰電波 Thermage FLX" },
    tag: { en: "Firming · Facial contour", sc: "紧肤抗衰 · 面部轮廓", hk: "緊緻抗衰 · 面部輪廓", tc: "緊緻抗老 · 臉部輪廓" },
    desc: { en: "Advanced radiofrequency skin-tightening treatment designed to improve the appearance of skin firmness and facial contours.", sc: "先进射频紧肤技术，改善肌肤松弛，提升面部轮廓的紧致感。", hk: "先進射頻緊膚技術，改善肌膚鬆弛，提升面部輪廓的緊緻感。", tc: "先進射頻緊膚技術，改善肌膚鬆弛，提升臉部輪廓的緊緻感。" },
  },
  {
    id: "hydrafacial", img: "img/treatments/hydrafacial.jpg", cat: "aesthetics", signature: true,
    name: { en: "HydraFacial", sc: "海菲秀 HydraFacial", hk: "水飛梭 HydraFacial", tc: "海菲秀 HydraFacial" },
    tag: { en: "Cleanse · Exfoliate · Hydrate", sc: "深层清洁 · 补水焕肤", hk: "深層清潔 · 補水煥膚", tc: "深層清潔 · 保濕煥膚" },
    desc: { en: "Deep cleansing, exfoliation, extraction and hydration in one treatment for a refreshed, radiant-looking complexion.", sc: "一次完成深层清洁、去角质、清除黑头与补水，令肌肤清透焕亮。", hk: "一次完成深層清潔、去角質、清除黑頭及補水，令肌膚清透亮澤。", tc: "一次完成深層清潔、去角質、粉刺清除與保濕，讓肌膚清透亮澤。" },
  },
  {
    id: "ipl", img: "img/treatments/ipl.jpg", cat: "aesthetics", signature: true,
    name: { en: "IPL Photorejuvenation", sc: "光子嫩肤", hk: "光子嫩膚", tc: "脈衝光（光子嫩膚）" },
    tag: { en: "Even tone · Pigmentation", sc: "光子嫩肤 · 肤色管理", hk: "光子嫩膚 · 膚色管理", tc: "淡斑亮膚 · 膚色管理" },
    desc: { en: "Light-based treatment designed to address the appearance of uneven skin tone, pigmentation and redness.", sc: "利用强脉冲光改善肤色不均、色斑及泛红，令肤色更均匀透亮。", hk: "利用強脈衝光改善膚色不均、色斑及泛紅，令膚色更均勻透亮。", tc: "利用強脈衝光改善膚色不均、斑點與泛紅，讓膚色更均勻透亮。" },
  },
  {
    id: "teo", img: "img/treatments/teo.jpg", cat: "aesthetics", signature: true,
    name: { en: "TEO Advanced Skin Hydration", sc: "泰奥科技水光护理", hk: "泰奧科技水光護理", tc: "泰奧科技水光護理" },
    tag: { en: "Device-assisted hydration", sc: "仪器水光 · 肌肤补水", hk: "儀器水光 · 肌膚補水", tc: "儀器水光 · 肌膚保濕" },
    desc: { en: "Advanced device-assisted skin hydration using the TEO system, designed to improve skin moisture, radiance and texture through a personalized treatment.", sc: "采用先进的泰奥水光仪器，结合个性化护理方案，改善肌肤干燥、暗沉及肤质问题，焕发水润光泽。", hk: "採用先進的泰奧水光儀器，配合個人化護理方案，改善肌膚乾燥、暗啞及膚質問題，煥發水潤光澤。", tc: "採用先進的泰奧水光儀器，搭配客製化護理方案，改善肌膚乾燥、暗沉與膚質問題，煥發水潤光澤。" },
  },
  {
    id: "gold-rf", img: "img/treatments/gold-rf.jpg", cat: "aesthetics",
    name: { en: "Gold RF Microneedling", sc: "黄金微针", hk: "黃金微針", tc: "黃金微針" },
    tag: { en: "Texture · Pores · Firmness", sc: "细致毛孔 · 紧致肌肤", hk: "細緻毛孔 · 緊緻肌膚", tc: "細緻毛孔 · 緊緻肌膚" },
    desc: { en: "Combines microneedling with radiofrequency to help improve the appearance of skin texture, pores and firmness.", sc: "微针结合射频技术，改善肤质粗糙、毛孔粗大及肌肤松弛。", hk: "微針結合射頻技術，改善膚質粗糙、毛孔粗大及肌膚鬆弛。", tc: "微針結合射頻技術，改善膚質粗糙、毛孔粗大與肌膚鬆弛。" },
  },
  {
    id: "tripollar", img: "img/treatments/tripollar.jpg", cat: "aesthetics",
    name: { en: "TriPollar RF Lifting", sc: "以色列 TriPollar 射频提升", hk: "以色列 TriPollar 射頻提升", tc: "以色列 TriPollar 射頻拉提" },
    tag: { en: "Lift · Contour", sc: "提拉 · 塑形", hk: "提拉 · 塑形", tc: "拉提 · 塑形" },
    desc: { en: "Gentle, comfortable radiofrequency treatment to help lift and refine the look of facial contours.", sc: "温和舒适的射频护理，帮助提拉紧致，改善面部轮廓。", hk: "溫和舒適的射頻護理，幫助提拉緊緻，改善面部輪廓。", tc: "溫和舒適的射頻療程，幫助拉提緊緻，改善臉部輪廓。" },
  },
  // ---- Facial ----
  {
    id: "skinceuticals", img: "img/treatments/skinceuticals.jpg", cat: "facial",
    name: { en: "SkinCeuticals Hydrating Antioxidant Facial", sc: "修丽可补水抗氧化护理", hk: "修麗可補水抗氧化護理", tc: "修麗可保濕抗氧化護理" },
    tag: { en: "Hydration · Antioxidant", sc: "补水 · 抗氧化", hk: "補水 · 抗氧化", tc: "保濕 · 抗氧化" },
    desc: { en: "A professional facial with SkinCeuticals products to replenish moisture and support healthy-looking skin.", sc: "采用修丽可专业产品，为肌肤深层补水，抵御氧化，维持健康状态。", hk: "採用修麗可專業產品，為肌膚深層補水，抵禦氧化，保持健康狀態。", tc: "採用修麗可專業產品，為肌膚深層保濕，抵禦氧化，維持健康狀態。" },
  },
  {
    id: "caviar", img: "img/treatments/caviar.jpg", cat: "facial",
    name: { en: "Maria Galland Caviar Firming Facial", sc: "玛丽嘉兰鱼子紧致护理", hk: "瑪麗嘉蘭魚子緊緻護理", tc: "瑪麗嘉蘭魚子緊緻護理" },
    tag: { en: "Firming · Nourishing", sc: "紧致 · 滋养", hk: "緊緻 · 滋養", tc: "緊緻 · 滋養" },
    desc: { en: "A luxurious caviar facial from Maria Galland Paris to nourish the skin and help reduce the look of fine lines.", sc: "法国玛丽嘉兰鱼子精华护理，深层滋养，淡化细纹，令肌肤紧致有弹性。", hk: "法國瑪麗嘉蘭魚子精華護理，深層滋養，淡化細紋，令肌膚緊緻有彈性。", tc: "法國瑪麗嘉蘭魚子精華護理，深層滋養，淡化細紋，讓肌膚緊緻有彈性。" },
  },
  {
    id: "deep-cleanse", img: "img/treatments/deep-cleanse.jpg", cat: "facial",
    name: { en: "Deep Cleansing & Extraction Facial", sc: "深层清洁针清护理", hk: "深層清潔針清護理", tc: "深層清潔粉刺護理" },
    tag: { en: "Clarify · Calm", sc: "清洁 · 舒缓", hk: "清潔 · 舒緩", tc: "清潔 · 舒緩" },
    desc: { en: "Thorough cleansing and professional extraction, finished with a calming treatment mask.", sc: "深层清洁与专业针清，配合医美级舒缓面膜，令肌肤清爽洁净。", hk: "深層清潔與專業針清，配合醫美級舒緩面膜，令肌膚清爽潔淨。", tc: "深層清潔與專業粉刺清除，搭配醫美級舒緩面膜，讓肌膚清爽潔淨。" },
  },
  {
    id: "hydrating-facial", img: "img/treatments/hydrating-facial.jpg", cat: "facial",
    name: { en: "Classic Hydrating Facial", sc: "面部清洁补水护理", hk: "面部清潔補水護理", tc: "臉部清潔保濕護理" },
    tag: { en: "Cleanse · Hydrate", sc: "清洁 · 补水", hk: "清潔 · 補水", tc: "清潔 · 保濕" },
    desc: { en: "A relaxing facial that cleanses and deeply hydrates — ideal as a first visit or regular maintenance.", sc: "清洁与深层补水兼备的舒缓面部护理，适合初次体验或日常保养。", hk: "清潔與深層補水兼備的舒緩面部護理，適合初次體驗或日常保養。", tc: "清潔與深層保濕兼具的舒緩臉部護理，適合初次體驗或日常保養。" },
  },
  // ---- Body & Wellness ----
  {
    id: "lymphatic", img: "img/treatments/lymphatic.jpg", cat: "body",
    name: { en: "Lymphatic Body Massage", sc: "身体淋巴按摩", hk: "身體淋巴按摩", tc: "身體淋巴按摩" },
    tag: { en: "Relax · Restore", sc: "放松 · 舒缓", hk: "放鬆 · 舒緩", tc: "放鬆 · 舒緩" },
    desc: { en: "A gentle, rhythmic body massage to help you relax and feel lighter.", sc: "轻柔有节奏的淋巴手法按摩，放松身心，舒缓疲劳。", hk: "輕柔有節奏的淋巴手法按摩，放鬆身心，舒緩疲勞。", tc: "輕柔有節奏的淋巴手法按摩，放鬆身心，舒緩疲勞。" },
  },
  {
    id: "moxibustion", img: "img/treatments/moxibustion.jpg", cat: "body",
    name: { en: "Back Moxibustion & Gua Sha", sc: "背部艾灸刮疗", hk: "背部艾灸刮療", tc: "背部艾灸刮痧" },
    tag: { en: "Traditional wellness", sc: "传统养生", hk: "傳統養生", tc: "傳統養生" },
    desc: { en: "Traditional warming moxibustion and gua sha for the back, shoulders and neck.", sc: "传统艾灸温养结合刮疗，舒缓肩颈背部。", hk: "傳統艾灸溫養結合刮療，舒緩肩頸背部。", tc: "傳統艾灸溫養結合刮痧，舒緩肩頸背部。" },
  },
  {
    id: "herbal-mud", img: "img/treatments/herbal-mud.jpg", cat: "body",
    name: { en: "Herbal Mud Moxibustion", sc: "中药泥灸", hk: "中藥泥灸", tc: "中藥泥灸" },
    tag: { en: "Warming · Soothing", sc: "温养 · 舒缓", hk: "溫養 · 舒緩", tc: "溫養 · 舒緩" },
    desc: { en: "A warming herbal mud therapy for deep comfort and relaxation.", sc: "以中药泥温敷，温和渗透，带来深层的舒适与放松。", hk: "以中藥泥溫敷，溫和滲透，帶來深層的舒適與放鬆。", tc: "以中藥泥溫敷，溫和滲透，帶來深層的舒適與放鬆。" },
  },
  {
    id: "back-care", img: "img/treatments/back-care.jpg", cat: "body",
    name: { en: "Back Skin Treatments", sc: "背部焕肤护理", hk: "背部煥膚護理", tc: "背部煥膚護理" },
    tag: { en: "IPL · HydraFacial · Extraction", sc: "光子 · 水飞梭 · 针清", hk: "光子 · 水飛梭 · 針清", tc: "脈衝光 · 海菲秀 · 粉刺清除" },
    desc: { en: "Bring our facial technologies to the back: IPL, HydraFacial and deep-cleansing extraction for smoother, clearer skin.", sc: "将面部科技护理延伸至背部：光子嫩肤、水飞梭与针清，令背部肌肤光滑洁净。", hk: "將面部科技護理延伸至背部：光子嫩膚、水飛梭及針清，令背部肌膚光滑潔淨。", tc: "將臉部科技護理延伸至背部：脈衝光、海菲秀與粉刺清除，讓背部肌膚光滑潔淨。" },
  },
  {
    id: "scalp", img: "img/treatments/scalp.jpg", cat: "body",
    name: { en: "Scalp HydraFacial & Hair Wash", sc: "头皮水飞梭护理", hk: "頭皮水飛梭護理", tc: "頭皮海菲秀護理" },
    tag: { en: "Scalp care", sc: "头皮养护", hk: "頭皮護理", tc: "頭皮保養" },
    desc: { en: "A deep-cleansing scalp treatment followed by a relaxing hair wash.", sc: "头皮深层清洁护理，配合舒适洗发，头皮清爽轻盈。", hk: "頭皮深層清潔護理，配合舒適洗髮，頭皮清爽輕盈。", tc: "頭皮深層清潔護理，搭配舒適洗髮，頭皮清爽輕盈。" },
  },
  {
    id: "hand", img: "img/treatments/hand.jpg", cat: "body",
    name: { en: "Hand Care", sc: "手部护理", hk: "手部護理", tc: "手部護理" },
    tag: { en: "Soften · Nourish", sc: "柔嫩 · 滋润", hk: "柔嫩 · 滋潤", tc: "柔嫩 · 滋潤" },
    desc: { en: "A nourishing treatment to soften and care for your hands.", sc: "滋润养护，令双手柔嫩细致。", hk: "滋潤養護，令雙手柔嫩細緻。", tc: "滋潤保養，讓雙手柔嫩細緻。" },
  },
];

// ============================================================
//  Promotions. With an `until` date, an entry is hidden automatically once it has passed
//  (build + browser). Live entries with an `id` can also be chosen in the booking form.
//  Text offer: see below. Poster:
//  { image: "img/promotions/2027-02-valentines.jpg", until: "2027-02-28",
//    title: { en: "Valentine's Specials", sc: "情人节特惠", hk: "情人節特惠", tc: "情人節特惠" } },
// ============================================================
export const promotions = [
  {
    id: "new-client-108",
    price: "$108",
    title: { en: "New Client Special", sc: "新客专享", hk: "新客專享", tc: "新客專享" },
    only: { en: "Only", sc: "仅需", hk: "只需", tc: "只要" },
    name: { en: "Deep Cleansing, Hydrating & Antioxidant Facial", sc: "深层清洁补水抗氧化面部护理", hk: "深層清潔補水抗氧化面部護理", tc: "深層清潔保濕抗氧化臉部護理" },
    detail: { en: "1 session · 120 minutes", sc: "1 次 · 120 分钟", hk: "1 次 · 120 分鐘", tc: "1 次 · 120 分鐘" },
    gift: { en: "Free 25-minute back massage", sc: "免费赠送 25 分钟背部按摩", hk: "免費送 25 分鐘背部按摩", tc: "免費贈送 25 分鐘背部按摩" },
    text: { en: "Pamper yourself with a refreshing facial and a relaxing back massage!", sc: "焕肤护理加上舒缓的背部按摩，好好宠爱自己！", hk: "煥膚護理加上舒緩的背部按摩，好好寵愛自己！", tc: "煥膚護理加上舒緩的背部按摩，好好寵愛自己！" },
  },
];

// ============================================================
//  Gallery. Photos go in static/img/gallery/. Only use client-authorized photos.
//  Example: { image: "img/gallery/room-1.jpg", caption: { en: "Treatment room", sc: "护理室", hk: "護理室", tc: "護理室" } },
// ============================================================
export const gallery = [];
