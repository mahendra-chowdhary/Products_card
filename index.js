// document.body.innerHTML+="<h1>hello</h1>"

// let data = [
//     {id:1,name:"mahi",price:'20'},
//     {id:2,name:"sai",price:'30'},
//     {id:3,name:"raju",price:'40'}
// ]

// data.forEach((value,index,array)=>{
//     // console.log(value.name)
//     document.body.innerHTML+=`<h1>${value.name}</h1>`
// })

const products = [
  { name: "Tv", price: 30000, desc: "this is tv related card" },
  { name: "Laptop", price: 30000, desc: "this is tv related card" },
  { name: "Mouse", price: 30000, desc: "this is tv related card" },
  { name: "Table", price: 30000, desc: "this is tv related card" },
  { name: "Bag", price: 30000, desc: "this is tv related card" },
  { name: "Tshirt", price: 30000, desc: "this is tv related card" },
  { name: "Ring", price: 30000, desc: "this is tv related card" },
  { name: "Fan", price: 30000, desc: "this is tv related card" },
  { name: "Oil", price: 30000, desc: "this is tv related card" },
  { name: "Bottle", price: 30000, desc: "this is tv related card" }
];

const container = document.getElementById("cardContainer");

products.forEach(item => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <h2>${item.name}</h2>
    <p>${item.desc}</p>
    <span class="price">${item.price}</span>
  `;

  container.appendChild(card);
});
