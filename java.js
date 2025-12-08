//!----------------------------------------------------------------------------

//! bu yerdagilar arifmetik amallar yani qoshish ayirish va hk.

//? console.log(5 + 5); //buni javobi 5+5=10 chiqadi
//? console.log("5" + 5); //bu buni javobi 55 chiqadi nimaga desak "" bunday emas 5 qilib yozish kerak
//? console.log("5" - 5); //buni javobi 5-5=0 chiqadi - "" string bilan yozsak ham ayiradi 
//? console.log("5" * 5); //buni javobi 25 chiqadi yani 5*5=25
//? console.log("5" / 5); //buni javobi 1 chiqadi yani 5/5=1

//! agar bir sonni qoshmoqchi bolsangiz "" siz yozish kerak sonni "5" bunday emas 5 qilib yozish kerak shunda qoshadi "" olib tashash kerak 
//! boshqa " - * / "larda farqi yoq qanday yozsangiz ham oladi string bilan ham stringsiz ham

///////////////////////////////////////////////////////////////////////////
//! bu yerdagilar esa solishtirish operatorlari

//?   !== qiymat va tip ikkalasi bo‘yicha
//? Agar qiymatlar yoki tiplar bir xil bo‘lmasa → true
//? Agar ikkalasi ham aynan bir xil bo‘lsa → false
//? != bu teng emas operatori yani 5 3 ga teng emas yani true deb javob qaytaradi 
// console.log(5 !== 5); //bu true va false deb javob qaytaradi
//! !== qiymat va tip ikkalasi bo‘yicha
//! Agar qiymatlar yoki tiplar bir xil bo‘lmasa → true
//! Agar ikkalasi ham aynan bir xil bo‘lsa → false

//? console.log(5 != 3);  // true (5, 3 ga teng emas)
//? console.log(5 != 5);  // false (5, 5 ga teng)
//! != bu Not Equal (teng emas) operatori.
//! Faqat qiymatni solishtiradi, tipni emas.
////////////////////////////////////////////////////////////////////////////
/* 
//!------------------------------------------------------------------------
== bu teng operatori
=== bu strict teng operatori yani qiymati va tipini tekshiradi
/  5 !== "10" Tip: number ≠ string Qiymat: 5 ≠ 10 Ikki tomonda ham farq bor Natija: true
/ !== bu 5 !== 5 bu boshida chapdagini tekshiradi bu number ekan va soni ni keyin ongni tekshiradi 
chapdagi ham ongdaki bilan bir xil ekan lekin bizni qoidamiz teng emas tipi va qiymati
shuning uchun false chiqaradi
/ != bu teng emas operatori
< bu kichkina operatori
> bu katta operatori
<= bu kichkina yoki teng operatori
>= bu katta yoki teng operatori
//!------------------------------------------------------------------------
*/
//? console.log(5 < 10); //bu true va false deb javob qaytaradi
//!bu 5ni 10dan kichkina emasligini aniqlash uchun yoziladi.. Yani kichkina degani

//? console.log(5 > 10); //bu true va false deb javob qaytaradi
//!bu 5ni 10dan katta emasligini aniqlash uchun yoziladi.. Yani katta degani

//? console.log(5 <= 10); //bu true va false deb javob qaytaradi
//!bu 5ni 10dan kichkina yoki tengligini aniqlash uchun yoziladi.. Yani kichkina yoki teng degani

//? console.log(5 >= 10); //bu true va false deb javob qaytaradi
//!bu 5ni 10dan katta yoki tengligini aniqlash uchun yoziladi.. Yani katta yoki teng degani

//! bu pastdagi stric deyiladi
//? console.log(5 === 5); //true
//! Nima uchun “strict” deyiladi?
//! Chunki u ikkita narsani bir vaqtning o‘zida tekshiradi:
//! Qiymati bir xilmi?
//! Tipi bir xilmi? Pastda yana bir misol bor 

//? console.log("5" === 5); //false
//! bu false chiqadi nega deganda "5" turi string 5 niki esa number shuning uchun false chiqadi

// ?console.log(5 == "5"); //true "" ichidagini songa aylantiradi

//!bu teng degani yani bir son bir songa tengmi shuni tekshiradi siz hohlasangiz "" string bilan yozsangiz ham boladi 

///////////////////////////////////////////////////////////////////////////////
// console.log(undefined == 0); //nega false boldi chunki undefined va 0 teng emas
// console.log(undefined != 0); //true bu teng emas operatori shuning uchun true

// console.log(null == 0); //false nega null va 0 teng emas
// console.log(null != 0); //true nega null va 0 teng emas

//////////////////////////////////////////////////////////////////

//! console.log( typeof null);    //!object
//? typeof null → "object"
//? Manosi: null bo‘sh qiymat, JavaScriptda tarixiy xatolik sabab object chiqadi.
//? Qisqacha: “Hech narsa, lekin object deb hisoblanadi.”
//? let a = null; 
//? console.log(a); // null

//! console.log(typeof undefined); //!undefined
//? typeof undefined → "undefined"
//? Manosi: qiymat berilmagan yoki o‘zgaruvchi mavjud emas.
//? Qisqacha: “Hech narsa hali berilmagan.”
//? let a
//? console.log(a); // undefined

//! console.log(typeof NaN);      //!number
//? typeof NaN → "number"
//? Manosi: “Not a Number” degan ma’no, lekin JavaScriptda tipi number.
//? Qisqacha: “Raqam bo‘lishi kerak edi, lekin xato.”
//? let a = 5;
//? let b = "goji";
//? console.log(a * b); // NaN

//! console.log(typeof Infinity); //!number
//? typeof Infinity → "number"
//? Manosi: cheksizlik ham son deb hisoblanadi.
//? Qisqacha: “Cheksiz son.”
//?  let a = 1;
//?  let b = 0;
//?  console.log(a / b); // Infinity

//! console.log(typeof "matn");       //!string
//? Qisqacha: “matn.”
//? console.log(typeof String);   //!function
//? typeof String → "function"
//? Manosi: String — bu matn yaratish uchun constructor function.
//? Qisqacha: “Matn yaratadigan funksiya.”

//! console.log(typeof Number);   //!function
//? typeof Number → "function"
//? Manosi: raqam yaratish uchun constructor function.
//? Qisqacha: “Raqam yaratadigan funksiya.”
//? let a=5;
//? console.log(typeof a); // number

//! console.log(typeof Boolean);  //!function
//? typeof Boolean → "function"
//? Manosi: true/false qiymat yaratadigan funksiy
//? Qisqacha: “Mantiqiy qiymat yaratadigan funksiya.”
//? let a=true;
//? console.log(typeof a); // boolean

//! console.log(typeof Object);   //!function
//? typeof Object → "function"
//? Manosi: yangi object yaratadigan funksiya.
//? Qisqacha: “Object yasash funksiyasi.”
/* let a = {
    name: "Feruzbek",
    familya: "Erkinov",
    yosh: 15,
    balandlik: 1.75,
} */
//? console.log(typeof a); // object

//! console.log(typeof Array);    //!function
//? typeof Array → "function"
//? Manosi: array yaratadigan funksiya.
//? Qisqacha: “Ro‘yxat (array) yasash funksiyasi.”
//? let a = [1, 2, 3, 4, 5]; //array
//? console.log(typeof a); // object

//! console.log(typeof Function); //!function
//? typeof Function → "function"
//? Manosi: har qanday functionning turi function.
//? Qisqacha: “Funksiya tipi
//? let a = function(){}; //function
//? console.log(typeof a); // function

////////////////////////////////////////////////////////////////////

// console.log() haqida
// • Ma’lumotni konsolga(hech qanday UI siz) chiqaradi (brauzer dev tools da).
// • Dasturchi kodni tekshirish, o‘zgaruvchilar qiymatini ko‘rish, funksiyalar qanday ishlashini kuzatish uchun ishlatiladi.
// • Kodni yozishda xatoliklarni topish va tushunishni osonlashtiradi.

// Xulosa:
// • console.log() → kodni kuzatish va test qilish uchun vosita.
// • U foydalanuvchiga emas, balki dasturchiga mo‘ljallangan.
// • Frontend’da brauzer konsolida, backend’da esa Node.js terminalida natija ko‘rsatadi.

///////////////////////////////////////////////////////////////////-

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

//! 1) Primitive Data Types

// 1. String "kjdfkjkfdj" //bu string yani matn
// 2. Number 55544.254 // bu number yani son
// 3. Boolean true / false bu boolean yani true yoki false
// 4. Null //bu null yani qiymat mavjud emas
// 5. Undefined //bu undefined yani qiymat mavjud emas
// 6. Symbol (buni keyin tushuntiraman)//bu symbol yani simvol
// 7. BigInt //bu bigInt yani katta sonlar bilan ishlash uchun ishlatiladi masalan 0n 1n

//! 2) Non-Primitive Data Types

//!------------------------------
// 1. Object //bu object yani 
// let user = {
//   name: "Ali",
//   age: 18
// };
//!------------------------------
// 2. Function
// function sayHi() {
//   console.log("Hi");
// }
//!------------------------------
// 3. Array
// let arr = ["Ali", "Vali", "Olim"];
//!-----------------------------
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
// console.log(typeof (ismi + yoshi));
// console.log(typeof (yoshi - balandligi));
// console.log(yoshi - balandligi);
// Qo'shish amali bo'lsa ichida bitta string bo'lsa hammasini string ga aylantirishga harakat qiladi.

//ko'paytiruv, bo'luv va ayiruv amallarida esa ularni songa aylantirishga harakat qiladi.
// Agar songa aylantira olmasa NaN (Not a Number) qaytaradi.

//?console.log(typeof Boolean); // function

//!----------------------------------------------//
//! bu obyekt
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
//-----------------------------------------//
//!bu array
// let nomi = ["Olma", "Banan", "Anor", "Behi", "Nok", "Olcha"];
// console.log(nomi);
// let nomi2 = ["Olma", "Banan", "Anor"];

//!bu function
// function mevalarniSanash(mevalar) {
//     return "Mening savatimda " + mevalar.length + "ta meva bor";
// }

// let soni = mevalarniSanash(nomi);
// let soni2 = mevalarniSanash(nomi2);
// console.log(soni);
// console.log(soni2);

// mevalarniSanash.name = "Mevalarni sanash funksiyasi";
// mevalarniSanash.length;

// console.log(mevalarniSanash.name);
//!-----------------------------------------------------------------------
// let mashina = {
// 	nomi: "BMW",
// 	rangi: "Qora",
// 	yili: 2020,
// 	narxi: 15000,
// 	chegirmasi: null,
// };
// console.log(typeof mashina.chegirmasi); // object

// let aaa = null;
// console.log(typeof aaa); // true

// let favourite = `Yahshi ko'rgan mashinam
// ${mashina.nomi}, rangi esa ${mashina.rangi}`;

// console.log(favourite);

// let son = 5;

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
// console.log(typeof (son1 + son2)); //bigint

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

//!++ increment
//!-- decrement

// console.log("5" + 3);// 53
// console.log("5" + true);// 5true
// console.log(5 + true); // 6 true=1
// console.log(5 + false);// 5 false=0
// console.log("5" - 3);// 2
// console.log("5" * "2");// 10
// console.log("10" % 6);// 4 qoldiq hisoblaydi
// console.log(10 % "6"); // 4 qoldiq hisoblaydi
// console.log(10 - "2x");// NaN
// console.log("5" * "2");// 10
// console.log(true * 5);// 5
// console.log(true % "besh");// NaN
// console.log(5 / 0); // Infinity
// console.log(-5 / 0);// -Infinity
// console.log(-10 % 3);// -1
// console.log(2 ** (3 ** 2));// 512
// console.log(2025 - undefined);// NaN 
// console.log(undefined + 5);// NaN
// console.log(undefined + "5");// undefined5
// console.log(null + 5);// 5
// console.log(null * 5);// 0 nega chunki null=0
// console.log(5 / null); // Infinity

//! let i = 5;
//! console.log(i++ + ++i);// 12

//! let j = 3;
//! console.log(j-- + --j); // 3 + 1 = 4
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//! ---- Tayinlash operatorlari(ASSIGNMENT) ----

//? 1. = tayinlash operatori
//? 2. += qo‘shib tayinlash operatori // a=a+5
//? 3. -= ayirib tayinlash operatori // a=a-5
//? 4. *= ko‘paytirib tayinlash operatori // a=a*5
//? 5. /= bo‘lib tayinlash operatori // a=a/5
//? 6. %= qoldiqni saqlab tayinlash operatori// a=a%5
//? 7. **= darajaga ko‘tarib tayinlash operatori// a=a**5

// let b = 2002;

// console.log(b);

// b = b + 18; // b = 2002 + 18 = 2020

// console.log(b);

// b += 18; //? b = b + 18 = 2020 + 18 = 2038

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

//! undefined qiymati bilan har qanday arifmetik amal bajarilganda natija NaN bo'ladi

//! true qiymati 1 ga teng, false qiymati 0 ga teng

//! string va number qiymatlari bilan arifmetik amallar bajarilganda, string qiymatlar avtomatik ravishda number ga aylantiriladi, faqatgina qo'shish operatori (+) istisno, u ikkala qiymatni string ga aylantiradi va ularni birlashtiradi (konkatinatsiya qiladi). Bu holatda qavslarga e'tibor berish kerak!!!

//! true 1 ga teng, false 0 ga teng

//! null qiymati - arifmetik amallar bajarilganda 0 ga teng

//! undefined qiymati - arifmetik amallar bajarilganda NaN ga teng

//! har qanday musbat son 0 ga bo'linganda natija Infinity bo'ladi

//! manfiy son 0 ga bo'linganda natija -Infinity bo'ladi

//! daraja operatori (**) chapdan o'ngga bajariladi, lekin ichma-ich darajalar hisoblanganda u o'ngdan chapga bajariladi

//! +=, -=, *=, /=, %=, **= operatorlari aynan shu o'zgaruvchining joriy qiymatini yangilash uchun ishlatiladi

//! post-increment (i++) va post-decrement (i--) operatorlari avval joriy qiymatni ishlatadi, keyin qiymatni oshiradi yoki kamaytiradi

//! pre-increment (++i) va pre-decrement (--i) operatorlari avval qiymatni oshiradi yoki kamaytiradi, keyin joriy qiymatni ishlatadi
//!========================================================================================================================================================================================
//!------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

//?TAQQOSLASH OPERATORLARI(COMPARISON OPERATORS)//
//
// 1. == teng operatori
// 2. != teng emas operatori
// 3. > katta operatori
// 4. < kichik operatori
// 5. >= katta yoki teng operatori
// 6. <= kichik yoki teng operatori

// console.log(null == 0); // false
// console.log(null != 0); // true

// console.log(5 + null);

// console.log(5 != null);

// console.log(5 == "5");

// console.log(5 == "5.0");

// console.log(5 === 5);

// console.log(5 === "5");

// console.log(5 !== 10);

// console.log(undefined == 0); // false
// console.log(undefined != 0); // true

// console.log(10 > null);

// console.log(undefined < 12);
// console.log(undefined > 12);

// console.log(null >= 0);

// console.log(null > 0);

//! Qoida: solishtirishlar qiymat turi bilan bo'ladi.

//! Bunda shunday qoida bor:
//! Agar NULL yoki UNDEFINED lar boshqa qiymatlar bilan == yoki != operatorlari bilan solishtirilsa qiymatlar number ga aylantirilmasdan solishtiriladi. UNDEFINED va NULL har doim bir biriga teng va ular boshqa hech bir qiymatga teng emas.
//! NULL va UNDEFINED lardan tashqari boshqa hamma qiymatlar songa o'tqazilib qiymatlari solishtiriladi.

//! Agar >,<,>=,<= operator ishlatilsa qiymatlar number ga aylantirilib solishtiriladi solishtiriladi(bu NULL va UNDEFINED lar uchun ham bajariladi).

// Bunga misollar:

// console.log(0 == false); // true
// console.log(0 == null); // false
// console.log(0 != null); // true
// console.log(0 == undefined); // false
// console.log(0 == ""); // true
// console.log(undefined == null); //true
// console.log(0 > null); //false
// console.log(0 > undefined); //false
// console.log(0 < null); //false
// console.log(0 < undefined); //false
// console.log(0 > undefined); //false

// console.log(0 >= null); //true

// console.log(0 >= undefined); //false, chunki undefined songa o'tqazilganda NaN ga aylantiriladi

// console.log(0 <= null); //true

// console.log(0 <= undefined); //false, chunki undefined songa o'tqazilganda NaN ga aylantiriladi

// 1. == teng operatori (loose equality
//(yumshoq tenglik))

// Bunda faqat qiymati tekshiriladi, ma'lumot turi bilan tekshirilmaydi.

// console.log(5 == "5"); // true
// console.log(5 === "5");// false
// console.log(5 == "4"); // false
// console.log(5 == "6"); // false
// console.log(5 == "5.0"); // true
// console.log(0 == false); // true
// console.log(0 === false);
//console.log(0 == null); //? false, bu holat == operatori null da ishlatilishi qoidasi tushadi.
//console.log(0 == undefined); //? false, bu holat == operatori undefined da ishlatilishi qoidasi tushadi.

// console.log(0 == ""); // true
// console.log(0 > "");// false
// console.log(0 < "");// false
// console.log(0 >= "");// false
// console.log(0 <= "");// false

//"" ni songa aylantirganda uning qiymati 0 ga teng bo'ladi.

// 2. != teng emas operatori (loose not equal)
// Bunda ham faqat qiymati tekshiriladi, ma'lumot turi bilan tekshirilmaydi.

// console.log(5 != "5"); // false
// console.log(5 != "4"); // true
// console.log(5 != "6"); // true
// console.log(5 != "5.0"); // false
// console.log(0 != false); // false
// console.log(0 != null); //? true, bu holat != operatori null da ishlatilishi qoidasi tushadi.
// console.log(0 != undefined); //? true, bu holat != operatori undefined da ishlatilishi qoidasi tushadi.
// console.log(0 != ""); // false

//! >,<,>=,<= operator ishlatilsa qiymatlar number ga aylantirilib solishtiriladi, HATTOKI NULL va UNDEFINED lar uchun ham bajariladi. NULL songa aylantirilsa 0 ga teng. UNDEFINED songa aylantirilsa NaN ga teng. Muhim eslatma: NaN bilan taqqoslash har doim false bo'ladi.

// 3. > katta operatori (greater than)
// Bunda faqat qiymati tekshiriladi, ma'lumot turi bilan tekshirishdan ma'no yo'q.

// console.log(5 > "4"); // true
// console.log(5 > "5"); // false
// console.log(5 > "6"); // false
// console.log(5 > "5.0"); // false
// console.log(0 > false); // false
// console.log(0 > null); // false
// console.log(0 > undefined); // false
// console.log(0 > ""); // false

// 4. < kichik operatori (less than)
//Bunda faqat qiymati tekshiriladi, ma'lumot turi bilan tekshirishdan ma'no yo'q.

// console.log(5 < "4");// false
// console.log(5 < "5");// false
// console.log(5 < "6");// true
// console.log(5 < "5.0");//false
// console.log(0 < false); //false
// console.log(0 < null);// false
// console.log(0 < undefined);// false
// console.log(0 < "");// false

// 5. >= katta yoki teng operatori (greater than or equal)
// Bunda ham faqat qiymati tekshiriladi, ma'lumot turi bilan tekshirilmaydi.

// console.log(5 >= "4");// true
// console.log(5 >= "5");// true
// console.log(5 >= "6");// false
// console.log(5 >= "5.0");// true
// console.log(0 >= false);// true
// console.log(0 >= null);// true
// console.log(0 >= undefined);//true
// console.log(0 >= "");// true
// console.log(null >= undefined); //!false
// console.log(null == undefined); //!true
// console.log(null === undefined); //!false

// console.log(typeof undefined);

// 6. <= kichik yoki teng operatori (less than or equal) Bunda ham faqat qiymati tekshiriladi, ma'lumot turi bilan tekshirilmaydi.

// console.log(5 <= "4");
// console.log(5 <= "5");
// console.log(5 <= "6");
// console.log(5 <= "5.0");
// console.log(0 <= false);
// console.log(0 <= null);
// console.log(0 <= undefined);
// console.log(0 <= "");

//! QAT'IY TENGLIK(STRICT EQUALITY)
//! Bunda qiymati ham ma'lumot turi ham taqqoslanadi.
// 7. === teng teng operatori (strictly equal(qat'iy tenglik))

// console.log(5 === "5");//false
// console.log(5 === "4");//false
// console.log(5 === "6");//false
// console.log(5 === "5.0");//false
// console.log(0 === "");//false
// console.log(0 === false);//false
// console.log(0 === null);//false
// console.log(0 === undefined);//false

// 8. !== teng emas operatori (strictly not equal(qat'iy teng emaslik)) tipini tekshiradi

// console.log(5 !== "5");//true
// console.log(5 !== "4");//true
// console.log(5 !== "6");//true
// console.log(5 !== "5.0");//true
// console.log(0 !== "");//true
// console.log(0 !== false);//true
// console.log(0 !== null);//true
// console.log(0 !== undefined);//true

//*************** MISOLLAR ***************//

// console.log(5 == 5);
// console.log(5 > 10);
// console.log(5 < 10);
// console.log(5 >= 10);
// console.log(5 <= 10);
// console.log(5 != 10);
// console.log(5 != 5);
// console.log(5 == "5");
// console.log(5 === "5");
// console.log(5 !== "5");
// console.log(5 === 5);
// console.log(5 !== 5);
// console.log(5 >= 5);
// console.log(5 <= 5);
// console.log(2025 !== undefined);
// console.log(2025 === undefined);
// console.log(2025 == undefined);
// console.log(2025 != undefined);
// console.log(2025 > undefined);
// console.log(2025 < undefined);
// console.log(2025 >= undefined);
// console.log(2025 <= undefined);

// console.log(5 === "4");
// console.log(5 !== "4");

//? =MANTIQIY OPERATORLAR(LOGICAL OPERATORS)=//

//? 1. && and operatori (VA operatori)
//? 2. || or operatori (YOKI operatori)
//? 3. ! not operatori (EMAS operatori)

// let ismi = "Anvar";
// let parol = "12345";
// let yoshi = 15;

// console.log(ismi == "anvar");
// console.log(parol == "12345");
// console.log(yoshi >= 15);

// let ism = "Anvar";
// let parol = "12345";
// let yosh = 15;

// console.log(ism == "Anvar")
// console.log(ism == "anvar");

// console.log(parol == "12345");
// console.log(parol == 12345);
// console.log(parol === 12345);
// console.log(parol == "123456");
// console.log(yosh == 15);

//!----------------------------------------------------------------------------------------------------------//!

// console.log(!5); //bu ! emas operatori deb yoziladi
// console.log(!!5);// bu !! esa true deb chiqiladi
// console.log(!!5);
//? 5n bu n bigint turiga kiradi


/* console.log(!!"");//bu false chiqadi
console.log(!"");//bu true chiqadi
console.log(!!" ");//bu true chiqadi
console.log(!" ");//bu false chiqadi
console.log(!!null);//bu false chiqadi
console.log(!null);//bu true chiqadi
console.log(!!undefined);//bu false chiqadi
console.log(!undefined);//bu true chiqadi
console.log(!!NaN);//bu false chiqadi
console.log(!NaN);//bu true chiqadi
console.log(!!0);//bu false chiqadi
console.log(!0);//bu true chiqadi
console.log(!!false);//bu false chiqadi
console.log(!false);//bu true chiqadi */

//? Boolean context har safar dastur biror ifodani true yoki false sifatida baholashi kerak bo'lganda paydo bo'ladi.

//* Shartli tuzilmalar (Conditional statements)if, else if, while, for kabi tuzilmalar ichidagi shartlar avtomatik ravishda Boolean kontekstda baholanadi.

//? Mantiqiy operatorlar (Logical operators)(!, &&, ||). Bu operatorlar operandlarni Boolean kontekstda baholaydi.

//? Ternary operator (?:). Shart qismi Boolean kontekstda tekshiriladi.

//* Sikl(Loop) shartlari while (expr) yoki do { ... } while (expr) ichidagi expr Boolean kontekstda avtomatik ravishda baholanadi.

//? Boolean tipiga majburan o‘tkazish (Boolean() yoki !! yoki !). Qiymatni to‘g‘ridan-to‘g‘ri Boolean kontekstga o‘tkazadi.

//? 1. Falsy qiymatlar
//? 2. Truthy qiymatlar

//? Agar taqqoslash operatorlari bo'lmasa, biror qiymatning o'zining true yoki false qiymatlarini tekshirmoqchi bo'lsak !! belgini shu qiymatning oldiga qo'yish orqali yoki Boolean() funksiyasi orqali Boolean kontekstga o'tkazish mumkin. Bular qiymatni majburan boolean turga(true yoki false ga) aylantiradi.

// ! — bu logical NOT operatori. U har doim Boolean qiymat qaytaradi (true yoki false).

//? Demak ! qiymatning boolean context ga inkor qilib o'tkazsa, !! belgi ifodaning inkor inkor varianti bilan asl qiymatni beradi.

//! Falsy qiymatlar(Bular boolean kontekstda false qiymat qaytaradi):

//? false
//? 0
//? -0
//? 0n
//? -0n
//? ""
//? null
//? undefined
//? NaN
// console.log(!!false);
// console.log(!!0);
// console.log(!!-0);
// console.log(!!0n);
// console.log(!!-0n);
// console.log(!!"");
// console.log(!!null);
// console.log(!!undefined);
// console.log(!!NaN);

//!-------------------------------------------------------------------
// console.log(false);
// console.log(0);
// console.log(-0);
// console.log(0n);
// console.log(-0n);
// console.log("");
// console.log(null);
// console.log(undefined);
// console.log(NaN);

// console.log(!!false);
// console.log(!!0);
// console.log(!!-0);
// console.log(!!0n);
// console.log(!!-0n);
// console.log(!!!"!");
// console.log(!!null);
// console.log(!!undefined);
// console.log(!!NaN);

// console.log(!!false);

// console.log(!!null);
// console.log(null > -5);

// console.log(!!0);
// console.log(!!false);
// console.log(!!"false");
// console.log(0n);
// console.log(!0n);
// console.log(!!NaN);

// console.log(!!100);

// console.log(!!"");
// console.log(!!" ");
// console.log(!!"  ");
// console.log(!!!!!null);
// console.log(10 > 25);

// console.log(!"");
// console.log(!!"");
// console.log(!0);
// console.log(!!0);
// console.log(!!0);
// console.log(!false);
// console.log(!!false);
// console.log(!null);
// console.log(!!null);
// console.log(!undefined);
// console.log(!!undefined);
// console.log(!NaN);
// console.log(!!NaN);
// console.log(!0n);
// console.log(!!0n);
// console.log(!-0n);
// console.log(!!-0n);

// console.log(!!false);
// console.log(!!0);
// console.log(!!-0);
// console.log(!!"");
// console.log(!!null);
// console.log(!!undefined);
// console.log(!!NaN);
// console.log(!!0n);
// console.log(!!-0n);

// console.log(Boolean(false));
// console.log(Boolean(0));
// console.log(Boolean(-0));
// console.log(Boolean(""));
// console.log(Boolean(null));
// console.log(Boolean(undefined));
// console.log(Boolean(NaN));
// console.log(Boolean(0n));
// console.log(Boolean(-0n));

//? Truthy qiymatlar(Bular Boolean kontekstda true qiymatni qaytaradi):

// Har qanday 0,-0, 0n, -0n bo'lmagan har qanday sonlar, malasalan: -12.3, 2025, ...
// " ", "  ", "   ", ...
// "Anvar" (Har qanday bo'sh bo'lmagan string)
// "0" (String ichida 0)
// "false" (String ichida false)
// 'false'
// true
// 1
// {}  // bo'sh obyekt

// function(){}
// {
//     ism: "Umid",
//     yoshi: 15,               // bo'sh bo'lmagan obyekt
//     manzili: "Xorazm"
// }

// []  bo'sh array
// [0]  bo'sh bo'lmagan array
// [1, 1015, "Anvar"]  bo'sh bo'lmagan array

// console.log(!!"0");
// console.log(!!0);
// console.log(0);

// console.log(!!-125);
// console.log(!"Abror");
// console.log(!!"Abror");

// console.log(!!" "); // true
// console.log(!!""); // false
// console.log(!""); //true
// console.log(!" "); //false

// console.log(!!"0");// true
// console.log(!"0");// false
// console.log(!!"false");// true
// console.log(!!false);// false
// console.log(!false);// true
// console.log(!!true);// true
// console.log(!!1);// true
// console.log(!!{});// true
// console.log(!![]);// true
// console.log(!!function () {});// true

// function qidir(){
// qidiruv bo'yicha algoritmlar
// }

// console.log(Boolean(-125));// true
// console.log(Boolean("Anvar"));// true
// console.log(Boolean(" "));//   true
// console.log(Boolean("0"));//   true
// console.log(Boolean("false")); //true
// console.log(Boolean(true));//  true
// console.log(Boolean(1));//   true
// console.log(Boolean({}));//   true
// console.log(Boolean([]));  //true
// console.log(Boolean(function () {}));// true

// console.log(!5 > 3); //!false
// console.log(!!5 > 3); //!false
// console.log(!5 < 3); //!true
// console.log(!!5 < 3); //!true
// console.log(!5 == 3); //!false
// console.log(!!5 == 3); //!false
// console.log(!5 === 3); //!false
// console.log(!!5 === 3); //!false
// console.log(!5 >= 3); //!false
// console.log(!!5 >= 3); //!false
// console.log(!5 <= 3); //!true
// console.log(!!5 <= 3); //!true
// console.log(!5 != 3); //!true
// console.log(!!5 != 3); //!true
// console.log(!5 !== 3); //!true
// console.log(!!5 !== 3); //!true

//? =MANTIQIY OPERATORLAR(LOGICAL OPERATORS)=//

//? 1. && and operatori (VA operatori)(mantiqiy ko'paytirish)
//? 2. || or operatori (YOKI operatori)(mantiqiy qo'shish)
//? 3. ! not operatori (EMAS operatori)

// let ismi = "Anvar";
// let parol = "12345";
// let yoshi = 15;

// console.log(ismi == "anvar");
// console.log(parol == "12345");
// console.log(yoshi >= 15);

// let ism = "Anvar";
// let parol = "12345";
// let yosh = 15;

// console.log(ism == "Anvar")
// console.log(ism == "anvar");

// console.log(parol == "12345");
// console.log(parol == 12345);
// console.log(parol === 12345);
// console.log(parol == "123456");
// console.log(yosh == 15);

// console.log(!!null && !!undefined);//false
// console.log(!!null || !!undefined);//false
// console.log(!null && !undefined);//true
// console.log(!null || !undefined);//true
// console.log(!null);//true
// console.log(!undefined);//true
// console.log(!!null);//false
// console.log(!!undefined);//false

// console.log(!!null && !!undefined);//false
// console.log(!!null || !!undefined);//false
// console.log(!null && !undefined);//true
// console.log(!null || !undefined);//true
// console.log(!null);//true
// console.log(!undefined);//true
// console.log(!!null);//false
// console.log(!!undefined);//false

// console.log(ism == "Anvar");
// console.log(ism == "anvar");
// console.log(ism == "anvar" || yosh == 15);
// console.log(ism == "anvar" && yosh == 15);
// console.log(ism == "anvar" && yosh == 16);

