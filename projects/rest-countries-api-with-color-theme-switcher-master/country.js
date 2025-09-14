const countryName = new URLSearchParams(location.search).get('name');
const flagImage=document.querySelector('.country-details img');
const countryNameH1 =document.querySelector('.country-details h1');
const nativeName =document.querySelector('.native-name');
const population =document.querySelector('.population');
const region =document.querySelector('.region');
const subRegion =document.querySelector('.sub-region');
const capital =document.querySelector('.capital');
const topLevelDomain =document.querySelector('.top-level-domain');
const currencies =document.querySelector('.currencies');
const languages =document.querySelector('.languages');
const borderCountries = document.querySelector('.border-countries');

fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
.then((res)=> res.json())
.then(([country])=>{
    console.log(country);
    flagImage.src= country.flags.svg;
    countryNameH1.innerText=country.name.common;
    population.innerText=country.population.toLocaleString('en-IN');
    region.innerText = country.region;
    subRegion.innerText = country.subregion?.[0] || 'N/A';
    capital.innerText = country.capital?.[0] || 'N/A';
    topLevelDomain.innerText = country.tld?.[0] || 'N/A';
    
    languages.innerText = country.languages ? Object.values(country.languages).join(', ') : 'N/A';
    currencies.innerText = country.currencies ? Object.values(country.currencies).map(c => c.name).join(', ') : 'N/A';
    

    if(country.name.nativeName){
        nativeName.innerText = Object.values(country.name.nativeName)[0].common;
    

    }
    else{
        nativeName.innerText= country.name.common;
        } 
    
        if (country.borders) {
      
            country.borders.forEach((border) => {
              fetch(`https://restcountries.com/v3.1/alpha/${border}`)
                .then((res) => res.json())
                .then(([borderCountry]) => {
                  
                  const borderCountryTag = document.createElement('a')
                  borderCountryTag.innerText = borderCountry.name.common
                  borderCountryTag.href = `country.html?name=${borderCountry.name.common}`
                  borderCountries.append(borderCountryTag)
                })
            })
          }
        
        
})
