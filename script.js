const API_URL = "https://fakestoreapi.com/products";

let products = [];
let filteredProducts = [];
let cart = 0;

const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const sortPrice = document.getElementById("sortPrice");
const cartCount = document.getElementById("cartCount");

async function fetchProducts(){
try{

document.getElementById("loader").style.display="block";

const res = await fetch(API_URL);
products = await res.json();

filteredProducts = [...products];

renderProducts(filteredProducts);
createCategories();

document.getElementById("loader").style.display="none";

}catch(error){
document.getElementById("loader").innerText="Failed to load products";
}
}

function renderProducts(data){

productContainer.innerHTML="";

data.forEach(product=>{

const col = document.createElement("div");
col.className="col-md-3 mb-4";

col.innerHTML=`
<div class="card">
<img src="${product.image}" class="card-img-top">
<div class="card-body">
<h6>${product.title.substring(0,40)}</h6>
<p>$${product.price}</p>

<button class="btn btn-primary btn-sm viewBtn">View</button>
<button class="btn btn-success btn-sm addCart">Add Cart</button>
</div>
</div>
`;

col.querySelector(".viewBtn").onclick=()=>showDetails(product);
col.querySelector(".addCart").onclick=()=>addToCart();

productContainer.appendChild(col);

});

}

function createCategories(){

let categories = [...new Set(products.map(p=>p.category))];

categories.forEach(cat=>{
let option=document.createElement("option");
option.value=cat;
option.textContent=cat;
categoryFilter.appendChild(option);
});

}

categoryFilter.addEventListener("change",()=>{

let value=categoryFilter.value;

if(value==="all"){
filteredProducts=[...products];
}
else{
filteredProducts=products.filter(p=>p.category===value);
}

renderProducts(filteredProducts);

});

searchInput.addEventListener("input",()=>{

let search=searchInput.value.toLowerCase();

let result=filteredProducts.filter(p=>
p.title.toLowerCase().includes(search)
);

renderProducts(result);

});

sortPrice.addEventListener("change",()=>{

let value=sortPrice.value;

if(value==="low"){
filteredProducts.sort((a,b)=>a.price-b.price);
}

if(value==="high"){
filteredProducts.sort((a,b)=>b.price-a.price);
}

renderProducts(filteredProducts);

});

function showDetails(product){

document.getElementById("modalTitle").innerText=product.title;
document.getElementById("modalImage").src=product.image;
document.getElementById("modalDescription").innerText=product.description;
document.getElementById("modalPrice").innerText="Price: $"+product.price;
document.getElementById("modalRating").innerText="Rating: "+product.rating.rate;

new bootstrap.Modal(document.getElementById("productModal")).show();

}

function addToCart(){
cart++;
cartCount.innerText=cart;
}

fetchProducts();