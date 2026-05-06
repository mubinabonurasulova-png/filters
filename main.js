// const users = [
//   {
//     id: 1,
//     name: "Ali Valiyev",
//     email: "ali@example.com",
//     role: "Admin",
//     status: "active",
//   },
//   {
//     id: 2,
//     name: "Olima Karimoa",
//     email: "olima@example.com",
//     role: "User",
//     status: "inactive",
//   },
//   {
//     id: 3,
//     name: "Sardor Azimov",
//     email: "sardor@example.com",
//     role: "Editor",
//     status: "active",
//   },
//   {
//     id: 4,
//     name: "Madina Rustamova",
//     email: "madina@example.com",
//     role: "User",
//     status: "active",
//   },
//   {
//     id: 5,
//     name: "Jasur Rahimov",
//     email: "jasur@example.com",
//     role: "User",
//     status: "pending",
//   },
//   {
//     id: 6,
//     name: "Nigora Shokirova",
//     email: "nigora@example.com",
//     role: "Moderator",
//     status: "active",
//   },
//   {
//     id: 7,
//     name: "Bobur Mansurov",
//     email: "bobur@example.com",
//     role: "User",
//     status: "inactive",
//   },
//   {
//     id: 8,
//     name: "Laylo Toirova",
//     email: "laylo@example.com",
//     role: "User",
//     status: "active",
//   },
//   {
//     id: 9,
//     name: "Farhod Ergashev",
//     email: "farhod@example.com",
//     role: "Editor",
//     status: "pending",
//   },
//   {
//     id: 10,
//     name: "Zuhra Akramova",
//     email: "zuhra@example.com",
//     role: "User",
//     status: "active",
//   },
// ];

const users = [
  { id: 1, name: "Ali", age: 17, role: "admin" },
  { id: 2, name: "Vali", age: 25, role: "user" },
  { id: 3, name: "Soli", age: 15, role: "admin" },
  { id: 4, name: "Gani", age: 30, role: "user" },
];

// ["ahmad", "bekzod", "dilshod", "elyor"] map yordamida barcha ismlarning birinchi harfini katta qiling (Masalan: "Ahmad").

// const result = users.map((users) => {
//   return users.name[0].toUpperCase() + users.slice(1);
// });

// console.log(result);

//filter yordamida ismining uzunligi 5 ta harfdan ko'p bo'lgan ismlarni ajratib oling.

// let ism = users.filter((users) => {
//   if (users.name.length >= 5) {
//     return true;
//   } else {
//     return false;
//   }
// });

// console.log(ism);

// Filter orqali 18 yoshdan kattalarini ajratib oling

let eighteen = users.filter((users) => {
  if (users.age > 18) {
    return true;
  } else {
    return false;
  }
});

console.log(eighteen);

//map orqali massivdagi barcha foydalanuvchilarning faqat ismlarini o'z ichiga olgan yangi massiv yarating (masalan: ["Ali", "Vali", ...]).

function user(users) {
  return users.map((user) => user.name);
}

console.log(user(users));

//filter orqali faqat role: "admin" bo'lganlarni ajratib oling.

let admin = users.filter((user) => user.role === "admin");

console.log(admin);

//================================================================================

const products = [
  { name: "Laptop", price: 1200, category: "Electronics" },
  { name: "T-shirt", price: 20, category: "Clothes" },
  { name: "Smartphone", price: 800, category: "Electronics" },
  { name: "Shoes", price: 50, category: "Clothes" },
];

//Chegirma: map yordamida barcha mahsulotlar narxini 10% ga arzonlashtirib, yangi massiv hosil qiling.

function price(products) {
  return products.map((p) => {
    return {
      ...p,
      price: p.price * 0.9,
    };
  });
}

console.log(price(products));

//Kategoriya: filter yordamida faqat "Electronics" kategoriyasiga tegishli mahsulotlarni ajrating.

let newPro = products.filter((products) => products.category === "Electronics");

console.log(newPro);
