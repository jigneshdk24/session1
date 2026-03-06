let original = {a:1,b:2,c:{d:{f:6}}};

let c1 = {...original};

let c2 = Object.assign({},original);

console.log(c1);
console.log(c2);