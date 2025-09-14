 let src ={
    age :12,
    wt:67,
    ht:180
 };
//  let dest = { ...src};

//  console.log("src:",src);
//  console.log("dest:",dest); 


 //assign 
//  let dest = Object.assign({},src);
//  console.log("src:",src);
//  console.log("dest:",dest);

// iteration
let dest ={}
for (let key in src){
    let newKey = key;
    let newvalue = src[key]
    dest[newKey]=newvalue;
   
}
console.log("src:",src);
 console.log("dest:",dest);
