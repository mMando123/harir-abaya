const fs = require('fs');
const content = fs.readFileSync('c:/Users/activ/Desktop/wep pwd/harir-abaya/dist/assets/index-DZ2uXABh.js', 'utf8');

// The bundle has something like: {id:1,name:"عباءة مسائية مخملية",price:"550"...}
// Let's find exactly the arrays for products and pageContents.

const pMatch = content.match(/id:1,name:"([^"]+)",price:"550".+?category:"يومية"\}\]/);
let productsArr = null;
if (pMatch) {
    productsArr = pMatch[0];
}

const cMatch = content.match(/track:\{title:"تتبع الطلب".+?\}\}/);
let contentsObj = null;
if (cMatch) {
    contentsObj = cMatch[0];
}

fs.writeFileSync('c:/Users/activ/Desktop/wep pwd/harir-abaya/recovery.json', JSON.stringify({
  products: productsArr,
  pageContents: contentsObj
}, null, 2), 'utf8');
