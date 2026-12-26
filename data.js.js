// Settings: yahan se badlein
const PHONE = "923455389822";   // restaurant WhatsApp
const PAY_NUMBER = "";          // JazzCash/Easypaisa number (khali = WhatsApp par poochhein)

const CATS = {all:["All","سب","🍽️"], rice:["Rice","چاول","🍚"], karahi:["Karahi","کڑاہی","🍲"],
  bbq:["BBQ","بار بی کیو","🍢"], fast:["Fast Food","فاسٹ فوڈ","🍔"], drinks:["Drinks","مشروبات","🥤"]};

// [category, English, Urdu, price]
const DEFAULT_DISHES = [
 ["rice","Chicken Biryani","چکن بریانی",350],["rice","Beef Pulao","بیف پلاؤ",400],
 ["rice","Kabuli Pulao","کابلی پلاؤ",450],["rice","Egg Fried Rice","انڈہ فرائیڈ رائس",300],
 ["karahi","Chicken Karahi (half)","چکن کڑاہی (آدھی)",900],["karahi","Mutton Karahi (half)","مٹن کڑاہی (آدھی)",1800],
 ["karahi","Chicken Handi","چکن ہانڈی",1000],["karahi","Daal Fry","دال فرائی",250],
 ["bbq","Seekh Kabab (4)","سیخ کباب (4)",400],["bbq","Chicken Tikka","چکن تکہ",350],
 ["bbq","Malai Boti","ملائی بوٹی",500],["bbq","Chapli Kabab (2)","چپلی کباب (2)",450],
 ["fast","Zinger Burger","زنگر برگر",400],["fast","Chicken Shawarma","چکن شوارما",250],
 ["fast","French Fries","فرنچ فرائز",200],["fast","Chicken Pizza","چکن پیزا",900],
 ["drinks","Chai","چائے",80],["drinks","Kahwa","قہوہ",60],
 ["drinks","Lassi","لسی",150],["drinks","Cold Drink","کولڈ ڈرنک",100]
];

// Browser storage se data parhna aur likhna
const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } };
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));
// User ke likhe text ko safe banana
const safe = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
