// Push & Pop

// 1

let m = [];
let add = m.push(1, 2, 3, 4, 5);
let x = m.pop();
let result = m.push(x * 2);

console.log(m);

// 2

let undo = ["Salom", "Dunyo", "Javascript"];
let minus = undo.pop();

let arxiv = [];
let ne = arxiv.push(minus);

console.log(undo);
console.log(arxiv);

//  3

let tasodif = [23, 40, 53, 26, 48];
let yigindisi = 0;

while (tasodif.length > 0) {
  let ayirish = tasodif.pop();
  yigindisi += ayirish;
}
console.log(yigindisi);

// Unshift & shift

// 1

let ismlar = ["Ali", "Vali", "Gani"];

let tugatkan = ismlar.shift();

ismlar.unshift("Eshmat");

console.log(ismlar);

console.log(tugatkan + " xaridni tugatti");

// 2

let sonlar = [3, 5, 234, 64, 35];

let olibTashlash = sonlar.shift();

sonlar.push(olibTashlash);

console.log(sonlar);

//  3

let news = ["Yangilik3", "Yangilik2", "Yangilik1"];

let last = news.unshift("Yangilik4", "Yangilik5");

if (news.length > 4) {
  news.pop();
}
console.log(news);

// splice

// 1

let joy = [10, 20, 30, 40, 50];

let javob = joy.splice(2, 1, 31, 32);
console.log(joy);

// 2

let mevalar = ["Olma", "Olcha", "Banan", "Anor", "Ananas", "Grusha"];

let index = Math.floor(mevalar.length / 2);

if (mevalar.length % 2 === 0) {
  index = index - 1;
}
let natija2 = mevalar.splice(index, 2);

console.log(mevalar);

// 3

let manfiy = [-34, 2, 53, -23, -5, 32, 1, 6, -4, 3, -8];

let g = 0;
for (let i = 0; i < manfiy.length; i++) {
  if (manfiy[i] < 0) {
    manfiy.splice(i, 1, 0);
  }
}

console.log(manfiy);

// slice

// 1

let sahifalar = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];
let ajratish = sahifalar.slice(1, 5);

console.log(sahifalar.slice(1, 5));
console.log(ajratish);
// Ikkita variant yozib qoydim

// 2

let a = [23, 5, 6, 82, 3, 75, 1];
let ajratish2 = a.slice(4, a.length);

console.log(a);
console.log(ajratish2);

// 3

let n = [32, 4, 6, 23, 7, 9, 39, 6, 4];

let d = n.slice();

d.push(999);

console.log(n);
console.log(d);


// foreach

// 1

let skidka = [100, 200, 300]

let foyiz = 0;
skidka.forEach((item) => {
    foyiz = item / 10
    console.log(item - foyiz);
})


// 2

let ism = ["Ali", "Vali"]

ism.forEach((item) => {
console.log(item, item.length, " harf ");

})

// 3

let juft = [24, 5, 6, 90, 3, 7, 10, 28]

let barchasi = 0;
juft.forEach((item) => {
    if(item % 2 === 0){
        barchasi += item
    }
})

console.log(barchasi);


// map

// 1

let c = [0, 20, 30, -5]
let f = c.map(function(c){
return c * 1.8 + 32
})
console.log(f);


// 2 

let foydalanuvchi = [
    {name: "Ali", age: 20},
    {name: "Vali", age : 25}
]
let foy = foydalanuvchi.map(function(foydalanuvchi){
    return foydalanuvchi.name
})
console.log(foy);

// 3 

let musbat = [-23, 3, 5, 54, -3, -64, -6]

let h = musbat.map(function(musbat){
    if(musbat < 0){
        return -0 - musbat // bu yerda Math.abs(musbat) ishlatsam bolar edi lekin ozim oylab topkanim uchun yozdim -0
    }else{
        return musbat
    }
})
console.log(h);


// String Arrays, strings

function salomlashish(ism) {
    console.log("Salom, " + ism + "!");
}
salomlashish('Ali');

const hisoblash = function(oylik) {
    return oylik * 12;
};
console.log(hisoblash(900000));

function kopaytirish(x, y) {
    return x * y;
}
console.log(kopaytirish(4, 5));

const dollarga = (som) => {
    return som / 12800;
};
console.log(dollarga(1100000));

const reverseArray = (arr) => arr.reverse();


const toUpper = (str) => str.toUpperCase();


const addToEnd = (arr, el) => {
    arr.push(el);
    return arr;
};


const getLength = (arr) => arr.length;


const replaceWord = (str, oldW, newW) => str.replace(oldW, newW);


const getFirst = (arr) => arr[0];


const strLength = (str) => str.length;


const addToStart = (arr, el) => {
    arr.unshift(el);
    return arr;
};


const toLower = (str) => str.toLowerCase();


const arrayToString = (arr) => arr.join(", ");


function fibonacci(n) {
    let a = 0, b = 1, c;
    if (n === 0) return a;
    for (let i = 2; i <= n; i++) {
        c = a + b;
        a = b;
        b = c;
    }
    return b;
}

const palindrommi = (matn) => {
    let teskari = matn.split('').reverse().join('');
    return matn === teskari;
};