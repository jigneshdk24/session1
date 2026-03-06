// A shallow copy creates a new object or array, but it only copies the reference to the nested objects or arrays. This means that if you modify a nested object in the copied instance, it will also reflect in the original instance.
//

const original = {a:1,b:{c:2}};

const shallowcopy = Object.assign({},original);
const spread = {...shallowcopy};


shallowcopy.a = 5; // this is okay 

shallowcopy.b.c = 6; // this will change the object 

console.log(shallowcopy);
console.log(original);





