var drinks=["Espresso","Double Espresso","Ristretto","Lungo","Americano","Macchiato","Cortado","Flat White","Cappuccino","Latte","Mocha","Caramel Macchiato","Turkish Coffee","Arabic Coffee","French Coffee","Hazelnut Coffee","Spanish Latte","Affogato","Irish Coffee","Nescafe"];
var prices={Small:20,Medium:25,Large:30};
var menu=document.getElementById("menu");
drinks.forEach(function(d){
  var card=document.createElement("div");
  card.style.cssText="width:230px;min-height:240px;padding:20px;border-radius:14px;background:rgba(18,10,5,.35);border:1px solid rgba(243,217,164,.25);color:#f3d9a4;font-family:Cormorant Garamond,serif;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center";
  var img="images/"+d.toLowerCase().replace(/ /g,"-")+".png";
  card.innerHTML='<img src="'+img+'" alt="" style="width:100%;height:128px;object-fit:contain;margin-bottom:10px" onerror="this.style.display=\'none\'"><h3 style="margin:0;font-size:24px;line-height:1.12">'+d+'</h3><div class="sizes" style="display:none;width:100%;margin-top:14px;font-size:17px;justify-content:space-between"></div>';
  var s="";for(var k in prices){s+="<span>"+k+"<br>"+prices[k]+"</span>";}
  var sizes=card.querySelector(".sizes");
  sizes.innerHTML=s;
  card.addEventListener("click",function(){
    sizes.style.display = (sizes.style.display === "flex") ? "none" : "flex";
  });
  menu.appendChild(card);
});var coldDrinks=["Mango","Strawberry","Orange","Lemon & Mint","Iced Coffee","Mojito","Blue Lagoon","Pina Colada","Watermelon","Guava","Sugarcane","Hibiscus","Iced Latte","Peach Iced Tea","Chocolate Milkshake"];
var coldFiles={"Lemon & Mint":"lemon-mint"};
var coldMenu=document.getElementById("coldmenu");
coldDrinks.forEach(function(d){
  var card=document.createElement("div");
  card.style.cssText="width:230px;min-height:240px;padding:20px;border-radius:14px;background:rgba(18,10,5,.35);border:1px solid rgba(243,217,164,.25);color:#f3d9a4;font-family:Cormorant Garamond,serif;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center";
  var img="images/"+(coldFiles[d]||d.toLowerCase().replace(/ /g,"-"))+".png";
  card.innerHTML='<img src="'+img+'" alt="" style="width:100%;height:128px;object-fit:contain;margin-bottom:10px" onerror="this.style.display=\'none\'"><h3 style="margin:0;font-size:25px;line-height:1.15">'+d+'</h3><div class="sizes" style="display:none;width:100%;margin-top:14px;font-size:17px;justify-content:space-between"></div>';
  var s="";for(var k in prices){s+="<span>"+k+"<br>"+prices[k]+"</span>";}
  var sizes=card.querySelector(".sizes");
  sizes.innerHTML=s;
  card.addEventListener("click",function(){
    sizes.style.display = (sizes.style.display === "flex") ? "none" : "flex";
  });
  coldMenu.appendChild(card);
});


var shishaMenu = document.getElementById("shishamenu");
shishaMenu.style.cssText = "display:flex;flex-wrap:wrap;gap:16px;justify-content:center";

var shishaFruit = ["Double Apple", "Mint", "Apple", "Watermelon", "Grape", "Lemon & Mint", "Mango", "Peach", "Blueberry", "Guava"];
var shishaFiles = { "Lemon & Mint": "lemon-mint" };
var shishaFruitPrice = 30;

var shishaArabic = [
  ["معسل قص", "qas", 10],
  ["معسل سلوم", "salloum", 10],
  ["معسل شرباتلي", "sharbatly", 10]
];

function shishaCard(name, file, price) {
  var card = document.createElement("div");
  card.style.cssText = "width:230px;min-height:240px;padding:20px;border-radius:14px;background:rgba(18,10,5,.35);border:1px solid rgba(243,217,164,.25);color:#f3d9a4;font-family:Cormorant Garamond,serif;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center";
  card.innerHTML = '<img src="images/shisha-' + file + '.png" alt="" style="width:100%;height:128px;object-fit:contain;margin-bottom:10px" onerror="this.style.display=\'none\'"><h3 style="margin:0;font-size:25px;line-height:1.15">' + name + '</h3><div style="margin-top:10px;font-size:18px">' + price + '</div>';
  return card;
}

shishaFruit.forEach(function(d) {
  shishaMenu.appendChild(shishaCard(d, shishaFiles[d] || d.toLowerCase().replace(/ /g, "-"), shishaFruitPrice));
});

var shishaArabicGroup = document.createElement("div");
shishaArabicGroup.style.cssText = "width:100%;margin-top:30px;padding-top:30px;border-top:1px solid rgba(243,217,164,.25);display:flex;flex-wrap:wrap;gap:16px;justify-content:center";
shishaArabic.forEach(function(a) {
  shishaArabicGroup.appendChild(shishaCard(a[0], a[1], a[2]));
});
shishaMenu.appendChild(shishaArabicGroup);