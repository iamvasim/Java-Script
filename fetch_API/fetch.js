const basic = fetch('https://api.potterdb.com//v1/characters');


const fetchData = async ()=>{
    console.log("Fetching data...");
    let response = await basic;
console.log(response);
let data = await response.json();
console.log(data.data[2].attributes.name);



    
}
fetchData();

