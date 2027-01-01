(function(root){
'use strict';
const perfumes=[{"id":1029678326,"name":"عطر العنبر الأبيض | White Amber Perfume"},{"id":2012903140,"name":"عطر بودرة إيطالية | Italian Powder Perfume"},{"id":1879773824,"name":"عطر كمبودي نسمات | Cambodi Nasamat Perfume"},{"id":75236279,"name":"عطر عنبر نسمات | Nasamat Amber Perfume"},{"id":1099532634,"name":"عطر الكسير نسمات | Elixir Nasamat Perfume"},{"id":1903008520,"name":"عطر رويال فلفت | Royal Velvet Perfume"},{"id":377005558,"name":"عطر ابسولو نسمات | Absolu Nasamat Perfume"},{"id":234907505,"name":"عطر الزعفران الفرنسي | French Saffron Perfume"},{"id":1585791965,"name":"عطر العود الإسباني | Spanish Oud Perfume"},{"id":1699726267,"name":"عطر وايت نسمات | White Nasamat Perfume"},{"id":490601452,"name":"عطر العود الإيطالي | Italian Oud Perfume"},{"id":2477741,"name":"عطر سبشل  نسمات | Special Nasamat Perfume"},{"id":379981390,"name":"عطر لبان نسمات | Nasamat Frankincense Perfume"},{"id":1174096522,"name":"عطر لبان مبخر | Smoked Frankincense Perfume"},{"id":547532685,"name":"عطر لورد نسمات | Lord Nasamat Perfume"},{"id":722616962,"name":"عطر عود مدخن | Smoked Oud Perfume"},{"id":1496654721,"name":"عطر فاير نسمات | Fire Nasamat Perfume"},{"id":1671874182,"name":"عطر هيل نسمات | Nasamat Cardamom Perfume"},{"id":1808207694,"name":"عطر هيل كولمبي | Colombian Cardamom Perfume"},{"id":2036360989,"name":"عطر مسك نسمات | Nasamat Musk Perfume"},{"id":361905150,"name":"عطر بودر وفانيلا | Powder & Vanilla Perfume"}];
const musks=[{"id":"musk-hell.n","name":"مسك هيل نسمات | HELL.N Musk"},{"id":"musk-italian","name":"المسك الإيطالي | ITALIAN Musk"},{"id":"musk-leather.n","name":"مسك جلد نسمات | LEATHER.N Musk"},{"id":"musk-mastic","name":"مسك مستكة | MASTIC Musk"},{"id":"musk-saffron.n","name":"مسك زعفران نسمات | SAFFRON.N Musk"},{"id":"musk-spanish","name":"المسك الإسباني | SPANISH Musk"},{"id":"musk-amber.n","name":"مسك عنبر نسمات | AMBER.N Musk"},{"id":"musk-kashmir","name":"مسك كشمير | KASHMIR Musk"},{"id":"musk-nasamat","name":"مسك نسمات | NASAMAT Musk"},{"id":"musk-powder","name":"مسك بودرة | POWDER Musk"},{"id":"musk-stellar","name":"مسك ستيلر | STELLAR Musk"},{"id":"musk-white.n","name":"مسك وايت نسمات | WHITE.N Musk"}];
const bodyhair=[{"id":1142979300,"name":"عطر الشعر العود الإسباني | Spanish Oud Hair Mist"},{"id":180428522,"name":"عطر شعر عنبر نسمات | Nasamat Amber Hair Mist"},{"id":1127511772,"name":"بخاخ للجسم العود الإسباني | Spanish Oud Body Spray"},{"id":1720086475,"name":"بخاخ للجسم عنبر نسمات | Nasamat Amber Body Spray"}];
const homesprays=[{"id":209905809,"name":"معطر جو | Berrie"},{"id":488334764,"name":"معطر جو | Cherry"},{"id":808567793,"name":"معطر جو | Musk"},{"id":1120120510,"name":"معطر جو | Apple"},{"id":923579585,"name":"معطر جو | Vanilla"},{"id":758068099,"name":"معطر جو | Powder"}];
// النسخ المحفوظة القديمة قد لا تحتوي المنتجات الأحدث
const products=[...perfumes,...musks,...bodyhair,...homesprays];
const collections={perfumes:{name:"مجموعة عطور نسمات الشرق",products:perfumes},musks:{name:"مجموعة مسك نسمات",products:musks},bodyhair:{name:"معطرات الجسم والشعر",products:bodyhair},home:{name:"معطرات الجو والمفارش",products:homesprays}};
// منتجات لا تذكر صفحتها في المتجر أي نوتات (فُحصت في 2027-01-01)
const missing=[361905150,1099532634,1903008520,2477741,547532685,722616962,1496654721,1808207694,2036360989,1142979300,180428522,1127511772,1720086475,209905809,488334764,808567793,1120120510,923579585,758068099];
const groups={
'حمضيات | Citrus':'برغموت|Bergamot;ليمون|Lemon;ليمون أخضر|Lime;برتقال|Orange;برتقال مر|Bitter orange;برتقال أحمر|Blood orange;يوسفي|Mandarin;كلمنتينا|Clementine;جريب فروت|Grapefruit;يوزو|Yuzu;سترون|Citron;كومكوات|Kumquat;بوميلو|Pomelo;بيتيغرين|Petitgrain;قشر الليمون|Lemon peel',
'أزهار | Floral':'ورد|Rose;ورد طائفي|Taif rose;ورد دمشقي|Damask rose;ياسمين|Jasmine;ياسمين سامباك|Jasmine sambac;زهر البرتقال|Orange blossom;نيرولي|Neroli;مسك الروم|Tuberose;يلانغ يلانغ|Ylang ylang;سوسن|Iris;بنفسج|Violet;زنبق الوادي|Lily of the valley;فاوانيا|Peony;ماغنوليا|Magnolia;فريزيا|Freesia;جاردينيا|Gardenia;زنبق|Lily;لوتس|Lotus;أوسمانثوس|Osmanthus;ميموزا|Mimosa;قرنفل زهري|Carnation;هيليوتروب|Heliotrope;نرجس|Narcissus;صفير|Hyacinth;ليلك|Lilac;زهرة الكرز|Cherry blossom;فرانجيباني|Frangipani;بلوميريا|Plumeria;شامباكا|Champaca;عسلية|Honeysuckle',
'فواكه | Fruity':'تفاح|Apple;تفاح أخضر|Green apple;كمثرى|Pear;خوخ|Peach;مشمش|Apricot;برقوق|Plum;كرز|Cherry;فراولة|Strawberry;توت العليق|Raspberry;توت أسود|Blackberry;عنب الثعلب الأسود|Blackcurrant;توت أزرق|Blueberry;عنب|Grape;تين|Fig;رمان|Pomegranate;أناناس|Pineapple;مانجو|Mango;باشن فروت|Passion fruit;ليتشي|Lychee;جوافة|Guava;بطيخ|Watermelon;شمام|Melon;جوز الهند|Coconut;تمر|Date;كيوي|Kiwi',
'خضراء وأعشاب | Green & Herbal':'لافندر|Lavender;لافاندين|Lavandin;نعناع|Mint;نعناع فلفلي|Peppermint;ريحان|Basil;إكليل الجبل|Rosemary;زعتر|Thyme;مريمية|Sage;مريمية كلاري|Clary sage;طرخون|Tarragon;أرطماسيا|Artemisia;بابونج|Chamomile;شاي أخضر|Green tea;شاي أسود|Black tea;ماتيه|Mate;ورق البنفسج|Violet leaf;ورق التين|Fig leaf;عشب مقصوص|Cut grass;جالبانوم|Galbanum;أوراق الطماطم|Tomato leaf;سرخس|Fern;طحالب بحرية|Seaweed;خيزران|Bamboo;أوكالبتوس|Eucalyptus;عشبة الليمون|Lemongrass',
'توابل | Spicy':'هيل|Cardamom;زعفران|Saffron;قرفة|Cinnamon;قرنفل|Clove;جوزة الطيب|Nutmeg;فلفل أسود|Black pepper;فلفل وردي|Pink pepper;فلفل أبيض|White pepper;زنجبيل|Ginger;كزبرة|Coriander;كمون|Cumin;يانسون|Anise;يانسون نجمي|Star anise;شمر|Fennel;كركم|Turmeric;فلفل حار|Chili;بهار حلو|Allspice;عرعر|Juniper',
'أخشاب وجذور | Woody':'عود|Oud;خشب الصندل|Sandalwood;أرز|Cedarwood;فيتيفر|Vetiver;باتشولي|Patchouli;غاياك|Guaiac wood;كشميران|Cashmeran;خشب الكشمير|Cashmere wood;سرو|Cypress;صنوبر|Pine;تنوب|Fir;بتولا|Birch;بلوط|Oak;خشب الورد|Rosewood;هينوكي|Hinoki;بابيروس|Papyrus;خشب الزيتون|Olive wood;خشب الأبنوس|Ebony;طحلب البلوط|Oakmoss;جذور السوسن|Orris root',
'راتنجات وعنبر | Resin & Amber':'عنبر|Amber;عنبر أبيض|White amber;عنبر رمادي|Ambergris;لبان|Frankincense;مر|Myrrh;بنزوين|Benzoin;لابدانوم|Labdanum;إليمي|Elemi;أوبوبوناكس|Opoponax;بلسم بيرو|Peru balsam;بلسم تولو|Tolu balsam;ستيراكس|Styrax;بخور|Incense;كوبايبا|Copaiba;صمغ المستكة|Mastic',
'حلوة ومأكولات | Gourmand':'فانيليا|Vanilla;تونكا|Tonka bean;كاكاو|Cacao;شوكولاتة داكنة|Dark chocolate;شوكولاتة بيضاء|White chocolate;قهوة|Coffee;كراميل|Caramel;عسل|Honey;سكر بني|Brown sugar;حلوى قطنية|Cotton candy;برالين|Praline;لوز|Almond;بندق|Hazelnut;فستق|Pistachio;حليب|Milk;كريمة|Cream;مارشميلو|Marshmallow;عرقسوس|Licorice;بسكويت|Biscuit;شراب القيقب|Maple syrup',
'مسك وأكوردات | Musk & Accords':'مسك|Musk;مسك أبيض|White musk;مسك قطني|Cotton musk;أمبريت|Ambrette;جلد|Leather;سويد|Suede;تبغ|Tobacco;دخان|Smoke;قطران|Tar;نوتات بحرية|Marine notes;نوتات مائية|Aquatic notes;أوزون|Ozone;ألدهيدات|Aldehydes;بودرة|Powdery accord;ملح|Salt;تراب رطب|Petrichor;حبر|Ink;أمبروكسان|Ambroxan;إيزو إي سوبر|Iso E Super;هيديون|Hedione'
};
const normalize=s=>s.normalize('NFKC').toLocaleLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').trim().replace(/\s+/g,' ');
const notes=Object.entries(groups).flatMap(([category,list])=>list.split(';').map(pair=>({label:pair.replace('|',' — '),category})));
const stages=['top','heart','base'];
const labels={top:'المقدمة | Top',heart:'القلب | Heart',base:'القاعدة | Base'};
function fresh(){return {version:1,custom:[],results:Object.fromEntries(products.map(p=>[p.id,Object.fromEntries(stages.map(k=>[k,{notes:[],empty:false}]))]))};}
function completed(s,list=products){return list.filter(p=>stages.every(k=>s.results[p.id][k].empty||s.results[p.id][k].notes.length>0)).length;}
function select(s,id,k,n,on){const a=s.results[id][k];a.notes=a.notes.filter(v=>v!==n);if(on){a.notes.push(n);a.empty=false;}}
function reviewEmpty(s,id,k,on){const a=s.results[id][k];a.empty=on;if(on)a.notes=[];}
function addCustom(s,value){const v=value.trim().replace(/\s+/g,' ');if(!v||v.length>160||/[\u0000-\u001f\u007f]/.test(v))throw Error('اكتب نوتة من 1 إلى 160 حرفًا.');const found=[...notes.map(n=>n.label),...s.custom].find(n=>normalize(n)===normalize(v));if(found)return found;if(s.custom.length>=500)throw Error('الحد الأقصى 500 نوتة مخصصة.');s.custom.push(v);return v;}
const filled=(s,p)=>stages.filter(k=>s.results[p.id][k].empty||s.results[p.id][k].notes.length>0);
// only: رقم منتج، أو مفتاح قسم، أو فارغ لكل الأقسام
const chosen=only=>Object.entries(collections).map(([key,c])=>({name:c.name,products:c.products.filter(p=>!only||only===key||only===p.id)}));
const recorded=(s,only)=>chosen(only).flatMap(c=>c.products).filter(p=>filled(s,p).length>0).length;
// النص المرسل يحتوي فقط ما سجّله المستخدم، بتنسيق واتساب (*عريض*) ونوتة في كل سطر
function report(s,only){
const out=[];
for(const c of chosen(only)){
const list=c.products.filter(p=>filled(s,p).length>0);
if(!list.length)continue;
out.push('━━━━━━━━━━━━','*'+c.name+'*','━━━━━━━━━━━━','');
list.forEach((p,i)=>{
out.push('*'+(i+1)+') '+p.name+'*','');
for(const k of filled(s,p)){const a=s.results[p.id][k];out.push('◆ *'+labels[k]+'*',...(a.empty?['• لا توجد نوتات']:a.notes.map(n=>'• '+n)),'');}
});
}
return out.length?['*نسمات الشرق*','*اقتراح نوتات عطرية*','هذه اقتراحات شخصية وليست التركيبة الرسمية للمنتج.','',...out].join('\n').trim():'';
}

function validate(raw){const fail=()=>{throw Error('ملف غير صالح أو غير متوافق. لم يتم تغيير بياناتك.');};if(!raw||raw.version!==1||!Array.isArray(raw.custom)||raw.custom.length>500||!raw.results||Object.keys(raw.results).length<20)fail();const s=fresh();for(const n of raw.custom){if(typeof n!=='string'||!n.trim()||n.length>160||/[\u0000-\u001f\u007f]/.test(n)||s.custom.some(x=>normalize(x)===normalize(n))||notes.some(x=>normalize(x.label)===normalize(n)))fail();s.custom.push(n);}const allowed=new Set([...notes.map(n=>n.label),...s.custom]);const sourceProducts=products.filter(p=>Object.hasOwn(raw.results,p.id));if(sourceProducts.length!==Object.keys(raw.results).length)fail();for(const p of sourceProducts){const r=raw.results[p.id];if(!r||Object.keys(r).length!==3)fail();for(const k of stages){const a=r[k];if(!a||typeof a.empty!=='boolean'||!Array.isArray(a.notes)||a.notes.some(n=>!allowed.has(n))||new Set(a.notes).size!==a.notes.length||(a.empty&&a.notes.length))fail();s.results[p.id][k]={notes:[...a.notes],empty:a.empty};}}return s;}
function whatsapp(text){const url='https://wa.me/?text='+encodeURIComponent(text);return url.length<=7500?url:null;}
const api={products,collections,missing,notes,stages,labels,normalize,fresh,completed,recorded,select,reviewEmpty,addCustom,report,validate,whatsapp};
if(typeof module!=='undefined')module.exports=api;else root.NotesCore=api;
})(typeof window!=='undefined'?window:globalThis);
