import type { Order, Product } from "./types";

const C = {
  black: { name: "أسود", hex: "#111111" },
  white: { name: "أبيض", hex: "#f5f5f5" },
  silver: { name: "فضي", hex: "#c7c7c7" },
  blue: { name: "أزرق", hex: "#2f5f9f" },
  gold: { name: "ذهبي", hex: "#d4b06a" },
  green: { name: "أخضر", hex: "#4a7a5a" },
  purple: { name: "بنفسجي", hex: "#7b6a9a" },
};

const PHONE_SPECS = ["128GB", "256GB"];
const WATCH_SPECS = ["مقاس واحد"];
const AUDIO_SPECS = ["لون واحد"];

export const SEED_PRODUCTS: Product[] = [
  // iPhones
  { id:"iphone-11", name:"iPhone 11", brand:"Apple", category:"phones", condition:"used", price:11500, oldPrice:13000, images:["/mobile/iphones/iphone-11.png"], specs:PHONE_SPECS, colors:[C.black,C.white], stock:6, description:"شاشة 6.1 بوصة Liquid Retina، شريحة A13 Bionic، كاميرا مزدوجة 12MP، Face ID. متوفر جديد أو مستعمل بحالة مفحوصة.", createdAt:"2026-12-01T10:00:00.000Z", sales:210 },
  { id:"iphone-12", name:"iPhone 12", brand:"Apple", category:"phones", condition:"used", price:14500, images:["/mobile/iphones/iphone-12.png"], specs:PHONE_SPECS, colors:[C.black,C.blue], stock:8, description:"شاشة Super Retina XDR، شريحة A14 Bionic، دعم 5G، تصميم بحواف مسطحة. متوفر جديد أو مستعمل.", createdAt:"2026-12-02T10:00:00.000Z", sales:190 },
  { id:"iphone-13", name:"iPhone 13", brand:"Apple", category:"phones", condition:"new", price:18500, images:["/mobile/iphones/iphone-13.png"], specs:["128GB","256GB"], colors:[C.black,C.blue], stock:10, description:"شريحة A15 Bionic، بطارية أفضل، كاميرا مزدوجة مع Cinematic mode. متوفر جديد ومتوفر مستعمل بحالة ممتازة.", createdAt:"2026-12-03T10:00:00.000Z", sales:260 },
  { id:"iphone-14", name:"iPhone 14", brand:"Apple", category:"phones", condition:"new", price:21500, images:["/mobile/iphones/iphone-14.png"], specs:["128GB","256GB"], colors:[C.black,C.white], stock:7, description:"أداء ثابت وكاميرا محسنة للإضاءة الضعيفة وميزات أمان. متوفر جديد أو مستعمل.", createdAt:"2026-12-04T10:00:00.000Z", sales:170 },
  { id:"iphone-15", name:"iPhone 15", brand:"Apple", category:"phones", condition:"new", price:27500, images:["/mobile/iphones/iphone-15.png"], specs:["128GB","256GB"], colors:[C.black,C.blue], stock:9, description:"Dynamic Island، منفذ USB-C، كاميرا 48MP، شريحة A16 Bionic. متوفر جديد أو مستعمل.", createdAt:"2026-12-05T10:00:00.000Z", sales:155 },
  { id:"iphone-15-pro-max", name:"iPhone 15 Pro Max", brand:"Apple", category:"phones", condition:"used", price:42000, images:["/mobile/iphones/iphone-15-pro-max.png"], specs:["256GB","512GB"], colors:[C.black,C.silver], stock:4, description:"إطار تيتانيوم، شريحة A17 Pro، كاميرا Telephoto 5x. متوفر جديد أو مستعمل فئة برو ماكس.", createdAt:"2026-12-06T10:00:00.000Z", sales:95 },
  { id:"iphone-16", name:"iPhone 16", brand:"Apple", category:"phones", condition:"new", price:34500, images:["/mobile/iphones/iphone-16.png"], specs:["128GB","256GB"], colors:[C.black,C.white], stock:11, description:"شريحة A18 وزر Camera Control وتحسينات كاميرا وبطارية. متوفر جديد أو مستعمل.", createdAt:"2026-12-07T10:00:00.000Z", sales:140 },
  { id:"iphone-16-pro-max", name:"iPhone 16 Pro Max", brand:"Apple", category:"phones", condition:"new", price:56500, images:["/mobile/iphones/iphone-16-pro-max.png"], specs:["256GB","512GB"], colors:[C.black,C.gold], stock:3, description:"شاشة كبيرة وأداء A18 Pro وكاميرات احترافية. متوفر جديد أو مستعمل حسب التوفر.", createdAt:"2026-12-08T10:00:00.000Z", sales:70 },
  { id:"iphone-17-pro-max", name:"iPhone 17 Pro Max", brand:"Apple", category:"phones", condition:"new", price:69000, images:["/mobile/iphones/iphone-17-pro-max.png"], specs:["256GB","512GB"], colors:[C.silver,C.black], stock:2, description:"أحدث فئة برو ماكس المتاحة، أداء فلاجشيب وكاميرات متقدمة. متوفر جديد أو مستعمل حسب الحالة.", createdAt:"2026-12-09T10:00:00.000Z", sales:30 },

  // Samsung
  { id:"samsung-galaxy-a15", name:"Samsung Galaxy A15", brand:"Samsung", category:"phones", condition:"new", price:6200, images:["/mobile/android/samsung-galaxy-a15.png"], specs:["128GB"], colors:[C.black,C.blue], stock:15, description:"اقتصادي بشاشة AMOLED وبطارية كبيرة، مناسب للاستخدام اليومي. متوفر جديد أو مستعمل.", createdAt:"2026-11-20T10:00:00.000Z", sales:180 },
  { id:"samsung-galaxy-a55", name:"Samsung Galaxy A55", brand:"Samsung", category:"phones", condition:"new", price:15500, images:["/mobile/android/samsung-galaxy-a55.png"], specs:["128GB","256GB"], colors:[C.black,C.blue], stock:12, description:"فئة متوسطة بتصميم معدني وشاشة Super AMOLED وبطارية 5000mAh. جديد/مستعمل.", createdAt:"2026-11-21T10:00:00.000Z", sales:160 },
  { id:"samsung-galaxy-z-fold5", name:"Samsung Galaxy Z Fold5", brand:"Samsung", category:"phones", condition:"used", price:42000, images:["/mobile/android/samsung-galaxy-z-fold5.png"], specs:["256GB","512GB"], colors:[C.black], stock:2, description:"قابل للطي بشاشة كبيرة للإنتاجية والـ multitasking. متوفر جديد أو مستعمل.", createdAt:"2026-11-22T10:00:00.000Z", sales:40 },

  // Xiaomi
  { id:"xiaomi-redmi-13c", name:"Xiaomi Redmi 13C", brand:"Xiaomi", category:"phones", condition:"new", price:4800, images:["/mobile/android/xiaomi-redmi-13c.png"], specs:["128GB"], colors:[C.black,C.green], stock:18, description:"اقتصادي ببطارية كبيرة وشاشة واسعة، مناسب للميزانية. جديد/مستعمل.", createdAt:"2026-11-15T10:00:00.000Z", sales:220 },
  { id:"xiaomi-redmi-note-13-pro", name:"Xiaomi Redmi Note 13 Pro", brand:"Xiaomi", category:"phones", condition:"new", price:11500, images:["/mobile/android/xiaomi-redmi-note-13-pro.png"], specs:["256GB"], colors:[C.black,C.purple], stock:10, description:"شاشة AMOLED وكاميرا عالية الدقة وبطارية قوية، قيمة ممتازة. جديد/مستعمل.", createdAt:"2026-11-16T10:00:00.000Z", sales:175 },
  { id:"xiaomi-13t-pro", name:"Xiaomi 13T Pro", brand:"Xiaomi", category:"phones", condition:"used", price:19500, images:["/mobile/android/xiaomi-13t-pro.png"], specs:["256GB"], colors:[C.black,C.green], stock:5, description:"أداء قوي وشاشة 144Hz وكاميرات Leica. جديد/مستعمل.", createdAt:"2026-11-17T10:00:00.000Z", sales:90 },
  { id:"xiaomi-14-ultra", name:"Xiaomi 14 Ultra", brand:"Xiaomi", category:"phones", condition:"new", price:39000, images:["/mobile/android/xiaomi-14-ultra.png"], specs:["512GB"], colors:[C.black,C.white], stock:3, description:"فلاجشيب كاميرا Leica، أداء قوي وشحن سريع. جديد/مستعمل.", createdAt:"2026-11-18T10:00:00.000Z", sales:45 },

  // Oppo
  { id:"oppo-a58", name:"Oppo A58", brand:"Oppo", category:"phones", condition:"new", price:6900, images:["/mobile/android/oppo-a58.png"], specs:["128GB"], colors:[C.black,C.green], stock:14, description:"اقتصادي عملي بشاشة كبيرة وبطارية 5000mAh. جديد/مستعمل.", createdAt:"2026-11-10T10:00:00.000Z", sales:130 },
  { id:"oppo-a78", name:"Oppo A78", brand:"Oppo", category:"phones", condition:"new", price:8200, images:["/mobile/android/oppo-a78.png"], specs:["128GB"], colors:[C.black,C.blue], stock:11, description:"بطارية جيدة وشحن سريع، مناسب للاستخدام اليومي. جديد/مستعمل.", createdAt:"2026-11-11T10:00:00.000Z", sales:120 },
  { id:"oppo-reno11-f", name:"Oppo Reno 11 F", brand:"Oppo", category:"phones", condition:"new", price:12500, images:["/mobile/android/oppo-reno11-f.png"], specs:["256GB"], colors:[C.green,C.blue], stock:8, description:"شاشة AMOLED وبطارية 5000mAh وشحن سريع. جديد/مستعمل.", createdAt:"2026-11-12T10:00:00.000Z", sales:85 },
  { id:"oppo-reno12", name:"Oppo Reno 12", brand:"Oppo", category:"phones", condition:"new", price:16500, images:["/mobile/android/oppo-reno12.png"], specs:["256GB"], colors:[C.black,C.silver], stock:6, description:"تصميم أنيق وميزات AI وكاميرا سيلفي قوية. جديد/مستعمل.", createdAt:"2026-11-13T10:00:00.000Z", sales:70 },

  // Vivo
  { id:"vivo-y36", name:"Vivo Y36", brand:"Vivo", category:"phones", condition:"new", price:7200, images:["/mobile/android/vivo-y36.png"], specs:["128GB"], colors:[C.black,C.gold], stock:13, description:"اقتصادي عملي ببطارية كبيرة ومساحة تخزين جيدة. جديد/مستعمل.", createdAt:"2026-11-05T10:00:00.000Z", sales:110 },
  { id:"vivo-y100", name:"Vivo Y100", brand:"Vivo", category:"phones", condition:"new", price:9800, images:["/mobile/android/vivo-y100.png"], specs:["128GB","256GB"], colors:[C.black,C.purple], stock:9, description:"شاشة AMOLED وتصميم خفيف، مناسب للاستخدام اليومي. جديد/مستعمل.", createdAt:"2026-11-06T10:00:00.000Z", sales:95 },
  { id:"vivo-v30", name:"Vivo V30", brand:"Vivo", category:"phones", condition:"new", price:15500, images:["/mobile/android/vivo-v30.png"], specs:["256GB"], colors:[C.blue,C.white], stock:7, description:"تركيز على السيلفي والإضاءة، تصميم نحيف وبطارية كبيرة. جديد/مستعمل.", createdAt:"2026-11-07T10:00:00.000Z", sales:80 },

  // Realme
  { id:"realme-c67", name:"Realme C67", brand:"Realme", category:"phones", condition:"new", price:7600, images:["/mobile/android/realme-c67.png"], specs:["128GB"], colors:[C.black,C.green], stock:12, description:"اقتصادي ببطارية كبيرة وكاميرا جيدة، مناسب للميزانية. جديد/مستعمل.", createdAt:"2026-11-01T10:00:00.000Z", sales:140 },
  { id:"realme-11-pro-plus", name:"Realme 11 Pro+", brand:"Realme", category:"phones", condition:"used", price:13500, images:["/mobile/android/realme-11-pro-plus.png"], specs:["256GB"], colors:[C.gold,C.black], stock:5, description:"كاميرا 200MP وتصميم مميز، فئة متوسطة عليا. جديد/مستعمل.", createdAt:"2026-11-02T10:00:00.000Z", sales:75 },
  { id:"realme-gt5-pro", name:"Realme GT5 Pro", brand:"Realme", category:"phones", condition:"new", price:22000, images:["/mobile/android/realme-gt5-pro.png"], specs:["256GB"], colors:[C.black], stock:4, description:"أداء قوي جدًا وقيمة عالية مقابل السعر. جديد/مستعمل.", createdAt:"2026-11-03T10:00:00.000Z", sales:60 },

  // Honor
  { id:"honor-x7b", name:"Honor X7b", brand:"Honor", category:"phones", condition:"new", price:6900, images:["/mobile/android/honor-x7b.png"], specs:["128GB"], colors:[C.black,C.silver], stock:16, description:"بطارية 6000mAh للاستخدام الطويل. جديد/مستعمل.", createdAt:"2026-10-28T10:00:00.000Z", sales:125 },
  { id:"honor-x9b", name:"Honor X9b", brand:"Honor", category:"phones", condition:"new", price:13500, images:["/mobile/android/honor-x9b.png"], specs:["256GB"], colors:[C.black,C.gold], stock:7, description:"شاشة متينة وبطارية كبيرة جدًا، عملي للتحمل. جديد/مستعمل.", createdAt:"2026-10-29T10:00:00.000Z", sales:100 },
  { id:"honor-magic6-pro", name:"Honor Magic6 Pro", brand:"Honor", category:"phones", condition:"new", price:39000, images:["/mobile/android/honor-magic6-pro.png"], specs:["512GB"], colors:[C.black,C.green], stock:3, description:"فلاجشيب بشاشة وكاميرا قوية وبطارية كبيرة. جديد/مستعمل.", createdAt:"2026-10-30T10:00:00.000Z", sales:35 },

  // Headphones
  { id:"airpods-pro-2", name:"Apple AirPods Pro (2nd Gen)", brand:"Apple", category:"headphones", condition:"new", price:10500, images:["/mobile/headphones/airpods-pro-2.png"], specs:AUDIO_SPECS, colors:[C.white], stock:10, description:"عزل ضوضاء قوي وصوت متوازن وتكامل ممتاز مع iPhone. جديد/مستعمل.", createdAt:"2026-12-10T10:00:00.000Z", sales:140 },
  { id:"sony-wh-1000xm5", name:"Sony WH-1000XM5", brand:"Sony", category:"headphones", condition:"new", price:14500, images:["/mobile/headphones/sony-wh-1000xm5.png"], specs:AUDIO_SPECS, colors:[C.black,C.silver], stock:6, description:"هيدفون عزل ضوضاء من الطراز الأول، بطارية طويلة وصوت ممتاز. جديد/مستعمل.", createdAt:"2026-12-11T10:00:00.000Z", sales:85 },
  { id:"jbl-tune-760nc", name:"JBL Tune 760NC", brand:"JBL", category:"headphones", condition:"new", price:4200, images:["/mobile/headphones/jbl-tune-760nc.png"], specs:AUDIO_SPECS, colors:[C.black,C.blue], stock:12, description:"هيدفون لاسلكي بعزل ضوضاء وسعر اقتصادي. جديد/مستعمل.", createdAt:"2026-12-12T10:00:00.000Z", sales:110 },
  { id:"galaxy-buds2-pro", name:"Samsung Galaxy Buds2 Pro", brand:"Samsung", category:"headphones", condition:"new", price:6200, images:["/mobile/headphones/galaxy-buds2-pro.png"], specs:AUDIO_SPECS, colors:[C.black,C.purple], stock:9, description:"صوت واضح وعزل ضوضاء وخفة في الوزن. جديد/مستعمل.", createdAt:"2026-12-13T10:00:00.000Z", sales:95 },
  { id:"anker-soundcore-life-q30", name:"Anker Soundcore Life Q30", brand:"Anker", category:"headphones", condition:"new", price:3200, images:["/mobile/headphones/anker-soundcore-life-q30.png"], specs:AUDIO_SPECS, colors:[C.black], stock:14, description:"قيمة ممتازة مقابل السعر، عزل ضوضاء وبطارية طويلة. جديد/مستعمل.", createdAt:"2026-12-14T10:00:00.000Z", sales:150 },

  // Watches
  { id:"apple-watch-series-9", name:"Apple Watch Series 9", brand:"Apple", category:"watches", condition:"new", price:17500, images:["/mobile/watches/apple-watch-series-9.png"], specs:WATCH_SPECS, colors:[C.black,C.silver], stock:7, description:"تتبع صحة ورياضة وإشعارات iPhone بتكامل قوي. جديد/مستعمل.", createdAt:"2026-12-15T10:00:00.000Z", sales:90 },
  { id:"galaxy-watch-6", name:"Samsung Galaxy Watch 6", brand:"Samsung", category:"watches", condition:"new", price:11500, images:["/mobile/watches/galaxy-watch-6.png"], specs:WATCH_SPECS, colors:[C.black,C.silver], stock:8, description:"Wear OS مع تتبع نوم وصحة ورياضة. جديد/مستعمل.", createdAt:"2026-12-16T10:00:00.000Z", sales:80 },
  { id:"huawei-watch-gt4", name:"Huawei Watch GT 4", brand:"Huawei", category:"watches", condition:"new", price:9800, images:["/mobile/watches/huawei-watch-gt4.png"], specs:WATCH_SPECS, colors:[C.green,C.black], stock:6, description:"تصميم كلاسيكي وبطارية تدوم أيام طويلة. جديد/مستعمل.", createdAt:"2026-12-17T10:00:00.000Z", sales:70 },
  { id:"xiaomi-smart-band-8", name:"Xiaomi Smart Band 8", brand:"Xiaomi", category:"watches", condition:"new", price:2200, images:["/mobile/watches/xiaomi-smart-band-8.png"], specs:WATCH_SPECS, colors:[C.black], stock:20, description:"سوار ذكي خفيف وسعر اقتصادي، تتبع خطوات ونوم وتمارين. جديد/مستعمل.", createdAt:"2026-12-18T10:00:00.000Z", sales:210 },
];

export const SEED_ORDERS: Order[] = [
  {
    id: "MOB-10482",
    items: [
      { productId:"iphone-13", name:"iPhone 13", image:"/mobile/iphones/iphone-13.png", price:18500, spec:"128GB", color:"أسود", quantity:1 },
    ],
    customer: { name:"أحمد حسن", phone:"01012345678", governorate:"القاهرة", address:"12 شارع التحرير، الدقي" },
    paymentMethod:"cash",
    status:"new",
    subtotal:18500,
    shippingFee:0,
    total:18500,
    createdAt:"2026-12-20T09:30:00.000Z",
  },
];
