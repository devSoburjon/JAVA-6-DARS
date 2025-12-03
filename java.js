//////////////////////////////////////////////////////////////////

//! bu yerdagilar arifmetik amallar yani qoshish ayirish va hk.

//? console.log(5 + 5);
//? console.log("5" + 5); 
//? console.log("5" - 5); 
//? console.log("5" * 5);
//? console.log("5" / 5);
//! agar bir sonni qoshmoqchi bolsangiz "" siz yozish kerak sonni "5" bunday emas 5 qilib yozish kerak shunda qoshadi "" olib tashash kerak 
//! boshqa " - * / "larda farqi yoq qanday yozsangiz ham oladi string bilan ham stringsiz ham

///////////////////////////////////////////////////////////////////////////
//! bu yerdagilar esa solishtirish operatorlari

//? console.log(5 !== 10); bu true va false deb javob qaytaradi
//! !== qiymat va tip ikkalasi bo‘yicha
//! Agar qiymatlar yoki tiplar bir xil bo‘lmasa → true
//! Agar ikkalasi ham aynan bir xil bo‘lsa → false

//? console.log(5 != 3);  // true (5, 3 ga teng emas)
//? console.log(5 != 5);  // false (5, 5 ga teng)
//! != bu Not Equal (teng emas) operatori.
//! Faqat qiymatni solishtiradi, tipni emas.

//? console.log(5 < 10); bu true va false deb javob qaytaradi
//!bu 5ni 10dan kichkina emasligini aniqlash uchun yoziladi.. Yani kichkina degani

//? console.log(5 > 10); bu true va false deb javob qaytaradi
//!bu 5ni 10dan katta emasligini aniqlash uchun yoziladi.. Yani katta degani

//? console.log(5 <= 10); bu true va false deb javob qaytaradi
//!bu 5ni 10dan kichkina yoki tengligini aniqlash uchun yoziladi.. Yani kichkina yoki teng degani

//? console.log(5 >= 10); //bu true va false deb javob qaytaradi
//!bu 5ni 10dan katta yoki tengligini aniqlash uchun yoziladi.. Yani katta yoki teng degani

//! bu pastdagi stric deyiladi
//? console.log(5 === 5);
//! Nima uchun “strict” deyiladi?
//! Chunki u ikkita narsani bir vaqtning o‘zida tekshiradi:
//! Qiymati bir xilmi?
//! Tipi bir xilmi? Pastda yana bir misol bor 

//? console.log("5" === 5); 
//! bu false chiqadi nega deganda "5" turi string 5 niki esa number shuning uchun false chiqadi

// ?console.log(5 == "5");
//!bu teng degani yani bir son bir songa tengmi shuni tekshiradi siz hohlasangiz "" string bilan yozsangiz ham boladi 

///////////////////////////////////////////////////////////////////////////////
// console.log(undefined == 0); //false
// console.log(undefined != 0); //true

// console.log(null == 0); //false
// console.log(null != 0); //true

//////////////////////////////////////////////////////////////////

// console.log( typeof null);    //!object
//? typeof null → "object"
//? Manosi: null bo‘sh qiymat, JavaScriptda tarixiy xatolik sabab object chiqadi.
//? Qisqacha: “Hech narsa, lekin object deb hisoblanadi.”

// console.log(typeof undefined); //!undefined
//? typeof undefined → "undefined"
//? Manosi: qiymat berilmagan yoki o‘zgaruvchi mavjud emas.
//? Qisqacha: “Hech narsa hali berilmagan.”

// console.log(typeof NaN);      //!number
//? typeof NaN → "number"
//? Manosi: “Not a Number” degan ma’no, lekin JavaScriptda tipi number.
//? Qisqacha: “Raqam bo‘lishi kerak edi, lekin xato.”

// console.log(typeof Infinity); //!number
//? typeof Infinity → "number"
//? Manosi: cheksizlik ham son deb hisoblanadi.
//? Qisqacha: “Cheksiz son.”

// console.log(typeof "");       //!string
//! Qisqacha: “matn.”
// console.log(typeof String);   //!function
//? typeof String → "function"
//? Manosi: String — bu matn yaratish uchun constructor function.
//? Qisqacha: “Matn yaratadigan funksiya.”

// console.log(typeof Number);   //!function
//? typeof Number → "function"
//? Manosi: raqam yaratish uchun constructor function.
//? Qisqacha: “Raqam yaratadigan funksiya.”

// console.log(typeof Boolean);  //!function
//? typeof Boolean → "function"
//? Manosi: true/false qiymat yaratadigan funksiy
//? Qisqacha: “Mantiqiy qiymat yaratadigan funksiya.”

// console.log(typeof Object);   //!function
//? typeof Object → "function"
//? Manosi: yangi object yaratadigan funksiya.
//? Qisqacha: “Object yasash funksiyasi.”

// console.log(typeof Array);    //!function
//? typeof Array → "function"
//? Manosi: array yaratadigan funksiya.
//? Qisqacha: “Ro‘yxat (array) yasash funksiyasi.”

// console.log(typeof Function); //!function
//? typeof Function → "function"
//? Manosi: har qanday functionning turi function.
//? Qisqacha: “Funksiya tipi

////////////////////////////////////////////////////////////////////

// console.log() haqida
// • Ma’lumotni konsolga(hech qanday UI siz) chiqaradi (brauzer dev tools da).
// • Dasturchi kodni tekshirish, o‘zgaruvchilar qiymatini ko‘rish, funksiyalar qanday ishlashini kuzatish uchun ishlatiladi.
// • Kodni yozishda xatoliklarni topish va tushunishni osonlashtiradi.

// Xulosa:
// • console.log() → kodni kuzatish va test qilish uchun vosita.
// • U foydalanuvchiga emas, balki dasturchiga mo‘ljallangan.
// • Frontend’da brauzer konsolida, backend’da esa Node.js terminalida natija ko‘rsatadi.

///////////////////////////////////////////////////////////////////

//!-----------------------------------------------------------------------------------------------
/* window — bu brauzerdagi global obyekt, ya’ni JavaScript’da hamma narsaning “ota konteyneri”. Agar siz console.log(window) desangiz, juda katta obyekt chiqadi. Unda brauzer API-lari, global funksiyalar, DOM bilan ishlash vositalari, va foydali propertylar jamlangan.

Console.log(window) orqali window obyektining ichini ko’ring!

document — bu brauzerda HTML sahifani ifodalovchi obyekt. U window ichida joylashgan va DOM (Document Object Model) orqali sahifani boshqarish imkonini beradi. Aslida, biz ko‘rayotgan har bir <div>, <p>, <img> va boshqa elementlar document ichida tugun (node) sifatida saqlanadi.

Console.log(document) orqali joriy document obyektining ichini ko’rish
Console.dir(Document) orqali document obyektining ichini ko’rish



Quyidagi misolda document obyektining ichidagi obyektlarga kirilgan:
document.body.style.backgroundColor = "red";

-	document
•	Bu obyekt.
•	DOM (Document Object Model) ning ildiz obyekti bo‘lib, butun HTML hujjatni ifodalaydi.

-	document.body
•	Bu ham obyekt.
•	HTML’dagi <body> elementini ifodalaydi.
•	Unda innerHTML, children, style kabi property’lar mavjud.

-	document.body.style
•	Bu CSSStyleDeclaration obyektidir.
•	<body> elementining barcha CSS xususiyatlarini o‘zida saqlaydi.
•	Masalan: style.color, style.margin, style.backgroundColor.

-	document.body.style.backgroundColor
•	Bu obyekt emas, balki property (qiymat).
•	U string tipidagi qiymatni saqlaydi (masalan "red", "blue", "rgb(255,0,0)").
•	Agar siz document.body.style.backgroundColor = "yellow"; desangiz, <body> fonini sariq rangga o‘zgartirasiz.

*/
//!-----------------------------------------------------------------------------------------------

//!-----------------------------------------------------------------------------------------------------
//? MA'LUMOT TURLARI (DATA TYPES)
// Javascript da ma'lumot turlari 2 ga bo'linadi:
// 1. Primitive Data Types (Primitive ma'lumot turlari - qiymat turlari)
// 2. Non-Primitive Data Types (Non-Primitive ma'lumot turlari - obyekt turlari, reference turlari yoki murakkab turlar(ichida birdan ortiq ma'lumotni key-value (kalit-qiymat) juftligi ko'rinishida saqlaydi))

// 1) Primitive Data Types

// 1. String "kjdfkjkfdj"
// 2. Number 55544.254
// 3. Boolean true / false
// 4. Null
// 5. Undefined
// 6. Symbol (buni keyin tushuntiraman)
// 7. BigInt

// 2) Non-Primitive Data Types

// 1. Object
// 2. Function
// 3. Array
// 4. Date (buni keyin tushuntiraman)
// 5. RegExp (buni keyin tushuntiraman)
// 6. Set (buni keyin tushuntiraman)
// 7. Map (buni keyin tushuntiraman)

//--------------------------------------------------------//

//1. String

// let ismi = "Aslbek";
// let familyasi = "Nasriddinov";

// console.log(ismi);
// console.log(typeof ismi); // string
// console.log(typeof familyasi); // string

// let ismi = "Aslbek";
// let yoshi = "O'n besh";
// let balandligi = 1.5;

// Qo'shish amali bo'lsa ichida bitta string bo'lsa hammasini string ga aylantirishga harakat qiladi.

//ko'paytiruv, bo'luv va ayiruv amallarida esa ularni songa aylantirishga harakat qiladi.
// Agar songa aylantira olmasa NaN (Not a Number) qaytaradi.
// console.log(typeof (ismi + yoshi));
// console.log(typeof (yoshi - balandligi));
// console.log(yoshi - balandligi);

// console.log(typeof Boolean);

//-----------------------------------//

// let Feruzbek = {
// 	ism: "Feruzbek",
// 	familya: "Erkinov",
// 	yosh: 15,
// 	balandlik: 1.75,
// };

// let Umidbek = {
// 	ism: "Umidbek",
// 	familya: "Qurbonov",
// 	yosh: 15,
// 	balandlik: 1.8,
// };

// console.log(typeof Umidbek.yosh);

// let nomi = ["Olma", "Banan", "Anor", "Behi", "Nok", "Olcha"];

// let nomi2 = ["Olma", "Banan", "Anor"];

// function mevalarniSanash(mevalar) {
// 	return "Mening savatimda " + mevalar.length + "ta meva bor";
// }

// let soni = mevalarniSanash(nomi);
// let soni2 = mevalarniSanash(nomi2);
// console.log(soni);
// console.log(soni2);

// mevalarniSanash.name = "Mevalarni sanash funksiyasi";
// mevalarniSanash.length;

// console.log(mevalarniSanash.name);

// let mashina = {
// 	nomi: "BMW",
// 	rangi: "Qora",
// 	yili: 2020,
// 	narxi: 15000,
// 	chegirmasi: null,
// };

// console.log(typeof mashina.chegirmasi);

// let aaa = null;
// console.log(typeof aaa); // true

// let favourite = `Yahshi ko'rgan mashinam
// ${mashina.nomi}, rangi esa ${mashina.rangi}`;

// console.log(favourite);

let son = 5;

// let mashina = {
// 	nomi: "BMW",
// 	rangi: "Qora",
// 	yili: 2020,
// 	narxi: 15000,
// 	modellari: {
// 		X5: 2020,
// 		X6: 2021,
// 		X7: 2022,
// 	},
// };

// console.log(Date.length);
// console.log(Date);
// console.log(Date.prototype);

// console.log(String.prototype);
// console.log(Number.prototype);

// console.log(Boolean.prototype);
// console.log(Object.prototype);

// console.log(mashina.tezligi);
// console.log(typeof mashina.tezligi);

// console.log(mashina.chegirmasi);

//?======MALUMOT TURLARI (DATA TYPES)========//

// 1) Primitive Data Types, value types, simple types

// 1. String "kjdfkjkfdj"
// 2. Number 55544.254
// 3. Boolean true / false
// 4. Null
// 5. Undefined
// 6. Symbol
// 7. BigInt

// 2) Non-Primitive Data Types, reference types, complex types, object types

// 1. Object
// 2. Function
// 3. Array

// let a = 12;
// let b = a;

// let mashina1 = {
// 	nomi: "BMW",
// 	rangi: "Qora",
// 	yili: 2020,
// 	narxi: 15000,
// };

// mashina1.nomi = "Audi";

// console.log(mashina1.nomi);

// console.log(mashina);

// console.log(mashina.nomi);

// let mashina2 = mashina1;

// mashina2.nomi = "Mercedes";

// console.log(mashina1.nomi);

// let boshlanish_kuni = 5;

// console.log("boshlanish kuni:" + boshlanish_kuni);
// boshlanish_kuni = boshlanish_kuni + 5;

// console.log("Tugash kuni:" + boshlanish_kuni);

// let mashina1 = {
// 	nomi: "BMW",
// 	rangi: "Qora",
// 	yili: 2020,
// 	narxi: 15000,
// };

// let mashina2 = mashina1;

// console.log(mashina2);

//--NULL va UNDEFINED farqi--//

// let a = 5;

// let mashina = {
// 	nomi: "Toyota",
// 	rangi: ["Oq", "Qora"],
// 	yili: [2021, 2022, 2023],
// 	manzil: null,
// };

// console.log(typeof mashina);

// console.log(typeof mashina.manzil);

// console.log(mashina.bahosi);

// let telefon;

// console.log(telefon);

// let m = 545454545454545454545454545445454545454545454545454545454545454545454;

// let p = 488686846465165151654464546546445445454545447778787878787847;

// console.log(typeof m);
// console.log(typeof p);

// console.log(m + p);

// console.log(typeof String);

//?======MALUMOT TURLARI (DATA TYPES)========//
// 1) Primitiv turlar, qiymat turlar, value types, simple types

// 2) Non-primitiv turlar, murakkab turlar, obyekt turlar, reference turlar

// let ism = "Umidbek";

// let Umidbek = {
// 	ism: "Umidbek",
// 	familya: "Qurbonov",
// 	yosh: "15",
// 	balandlik: 1.8,
// 	qiziqishlari: {
// 		sport: "Football",
// 		dasturlash: "Python",
// 		fanlar: "Adabiyot",
// 		uyinlar: "Free Fire",
// 	},
// 	sertifikatlari: null,
// 	telefon_modeli: "Samsung Galaxy A12",
// };

// console.log(typeof Umidbek.qiziqishlari.sport);

// console.log(typeof Umidbek.sertifikatlari);

// console.log(Umidbek.telefon_modeli);

// let y;

// console.log(y);

// let son1 =
// 	454454557444787487878787878787878787878787878787878787878787878787845444n;
// let son2 = 6658478787878787878787878787878787878787878787878787878787878765n;

// console.log(son1 + son2);
// console.log((son1 + son2).toString());

// console.log(typeof son1);
// console.log(typeof son2);
// console.log(typeof (son1 + son2));

// console.log(typeof BigInt(5));
// console.log(typeof String);

// let ism1 = 2025;
// let ism2 = 2030;

// console.log("bu sonlarning yig'indisi   " + ism1 + ism2);

// ``;

// let birinchi = 5;
// let ikkinchi = 10;

// let javob = {
// 	hisoblovchi_ismi: "Aslbek",
// 	birinchi_son: birinchi,
// 	ikkinchi_son: ikkinchi,
// 	natija: birinchi + ikkinchi,
// };

// console.log(javob.hisoblovchi_ismi);

// let uquvchi1 = {
// 	ism: "Ali",
// 	familya: "Valiyev",
// 	yosh: 16,
// 	balandlik: 1.75,
// 	manzil: null,
// 	qiziqishlari: {
// 		sport: "Basketbol",
// 		dasturlash: "JavaScript",
// 		musiqa: "Pop",
// 	},
// };

// console.log(uquvchi1);

// let uquvchi2 = uquvchi1;

// uquvchi2.ism = "Behruz";

// console.log(uquvchi1);
// console.log(uquvchi2);

//!-------------------------------------------------------------------------------------------------

//? ==== Arifmetik operatorlar(ARITHMETIC) =====
//? 1. + qo'shish operatori
//? 2. - ayirish operatori
//? 3. * ko'paytirish operatori
//? 4. / bo'lish operatori
//? 5. % qoldiq operatori
//? 6. ** daraja operatori

// Qo'shish operatori

//++ increment
//-- decrement

// console.log("5" + 3);
// console.log("5" + true);
// console.log(5 + true);
// console.log(5 + false);
// console.log("5" - 3);
// console.log("5" * "2");
// console.log("10" % 6);
// console.log(10 - "2x");
// console.log("5" * "2");
// console.log(true * 5);
// console.log(true % "besh");
// console.log(5 / 0);
// console.log(-5 / 0);
// console.log(-10 % 3);
// console.log(2 ** (3 ** 2));
// console.log(2025 - undefined);
// console.log(undefined + 5);
// console.log(undefined + "5");
// console.log(null + 5);
// console.log(null * 5);
// console.log(5 / null);

// let i = 5;
// console.log(i++ + ++i);

// let j = 3;
// console.log(j-- + --j); // 3 + 1 = 4

//? === Tayinlash operatorlari(ASSIGNMENT) ===

//? 1. = tayinlash operatori
//? 2. += qo‘shib tayinlash operatori
//? 3. -= ayirib tayinlash operatori
//? 4. *= ko‘paytirib tayinlash operatori
//? 5. /= bo‘lib tayinlash operatori
//? 6. %= qoldiqni saqlab tayinlash operatori
//? 7. **= darajaga ko‘tarib tayinlash operatori

// let b = 2002;

// console.log(b);

// //*************************************

// b = b + 18; // b = 2002 + 18 = 2020

// console.log(b);
// //*************************************

// b += 18; // b = b + 18 = 2020 + 18 = 2038

// console.log(b);

// b -= 12; //b = b - 12

// b = 2026
// --b = b - 1 = 2025

// ++b = b + 1 = 2026

// b++ = b + 1 = 2026

// b-- = b - 1 = 2025

// console.log(--b - ++b);

//console.log(b-- - ++b);

// console.log(b-- - b++);

// console.log(b);

// let c = 10;

// console.log(c);

// c *= 5;

// console.log(c++);

// console.log(c);

// c /= 3;

// console.log(c);

// c %= 6; // c = 5

// console.log(c);

// c **= 3; // c = 5**3 = 125

// console.log(c);

// let d = "2";
// d **= 3;
// console.log(d);

//!---------------------------------------------------------------------------------------------------
//!---------------------------------------------------------------------------------------------------
//? ======ARIFMETIK OPERATORLAR(ARITHMETIC)=======

//? 1. + qo'shish operatori (addition)
//? 2. - ayirish operatori (subtraction)
//? 3. * ko'paytirish operatori (multiplication)
//? 4. / bo'lish operatori (division)
//? 5. % qoldiq operatori (modulus)
//? 6. ** daraja operatori (exponentiation)

//? 7. ++ orttirish operatori(increment)  i++(post-increment), ++i(pre-increment)

//? 8. -- kamaytirish operatori(decrement)  i--(post-decrement), --i(pre-decrement)

//* =======TAYINLASH OPERATORLARI(ASSIGNMENT)========

//? 1. = tayinlash operatori
//? 2. += qo‘shib tayinlash operatori
//? 3. -= ayirib tayinlash operatori
//? 4. *= ko‘paytirib tayinlash operatori
//? 5. /= bo‘lib tayinlash operatori
//? 6. %= qoldiqni saqlab tayinlash operatori
//? 7. **= darajaga ko‘tarib tayinlash operatori

//**TAYINLASH OPERATORLARI INGLIZCHASI BILAN**

//? 1. = tayinlash (assignment)
//? 2. += qo‘shib tayinlash (addition assignment)

//? 3. -= ayirib tayinlash (subtraction assignment)

//? 4. *= ko‘paytirib tayinlash (multiplication assignment)

//? 5. /= bo‘lib tayinlash (division assignment)

//? 6. %= qoldiqni saqlab tayinlash (modulus assignment)

//? 7. **= darajaga ko‘tarib tayinlash (exponentiation assignment)

//?===================================//

//!MISOLLAR

// console.log("5" + 3); // 53
// console.log("5" + (10 + 3)); // 513
// console.log(5 + true); // 6
// console.log(5 + false); // 5
// console.log("5" - 3); // 2
// console.log("5" * "2"); // 10
// console.log("10" / 2); // 5
// console.log(10 - "2x"); // NaN
// console.log("5" * "2"); // 10
// console.log(true * 5); // 5
// console.log(true % "besh"); // NaN
// console.log(5 / 0); // Infinity
// console.log(-5 / 0); // -Infinity
// console.log(10 % 3); // 1
// console.log(-10 % 3); // -1
// console.log(2 ** (3 ** 2)); // 512
// console.log(2025 - undefined); // NaN
// console.log(undefined + 5); // NaN
// console.log(null + 5); // 5
// console.log(null * 5); // 0
// console.log(5 / null); // Infinity

// let i = 5;
// console.log(i++ + ++i); // 12

// let j = 3;
// console.log(j-- + --j); // 4

// let x = "5";
// x += 2;
// console.log(x); // 52

// let y = "10";
// y -= 2;
// console.log(y); // 8

// let z = "3";
// z *= "2";
// console.log(z); // 6

// let a = 20;
// a /= 5;
// console.log(a); // 4

// let b = 17;
// b %= 5;
// console.log(b); // 2

// let c = 2;
// c **= 3;
// console.log(c); // 8

// let d = "2";
// d **= 3;
// console.log(d); // 8

// let e = "2";
// e **= "3";
// console.log(e); // 8

// let f = "2";
// f **= "3x";
// console.log(f); // NaN

// let g = "2";
// g **= "3y";
// console.log(g); // NaN

// let h = "2";
// h **= "3z";
// console.log(h); // NaN

// undefined qiymati bilan har qanday arifmetik amal bajarilganda natija NaN bo'ladi

// true qiymati 1 ga teng, false qiymati 0 ga teng

// string va number qiymatlari bilan arifmetik amallar bajarilganda, string qiymatlar avtomatik ravishda number ga aylantiriladi, faqatgina qo'shish operatori (+) istisno, u ikkala qiymatni string ga aylantiradi va ularni birlashtiradi (konkatinatsiya qiladi). Bu holatda qavslarga e'tibor berish kerak!!!

// true 1 ga teng, false 0 ga teng

// null qiymati - arifmetik amallar bajarilganda 0 ga teng

// undefined qiymati - arifmetik amallar bajarilganda NaN ga teng

// har qanday musbat son 0 ga bo'linganda natija Infinity bo'ladi

// manfiy son 0 ga bo'linganda natija -Infinity bo'ladi

// daraja operatori (**) chapdan o'ngga bajariladi, lekin ichma-ich darajalar hisoblanganda u o'ngdan chapga bajariladi

// +=, -=, *=, /=, %=, **= operatorlari aynan shu o'zgaruvchining joriy qiymatini yangilash uchun ishlatiladi

// post-increment (i++) va post-decrement (i--) operatorlari avval joriy qiymatni ishlatadi, keyin qiymatni oshiradi yoki kamaytiradi

// pre-increment (++i) va pre-decrement (--i) operatorlari avval qiymatni oshiradi yoki kamaytiradi, keyin joriy qiymatni ishlatadi
//!========================================================================================================================================================================================