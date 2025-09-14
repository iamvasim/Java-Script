fetch("https://dummyjson.com/ip")
.then((res)=>{
    return res.json();
}).then((data)=>{
    console.log(data);
   

})
