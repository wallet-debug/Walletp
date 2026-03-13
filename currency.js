const currencyMap={

MX:"MXN",
CL:"CLP",
DO:"DOP",
EC:"USD",
SV:"USD",
GT:"GTQ",
HN:"HNL",
NI:"NIO",
PA:"PAB",
PY:"PYG",
PE:"PEN",
PR:"USD",
ES:"EUR",
UY:"UYU",
VE:"VES",
DK:"DKK",
SE:"SEK",
PL:"PLN",
CZ:"CZK",
RO:"RON",
US:"USD",
CA:"CAD",
AU:"AUD",
NZ:"NZD",
AT:"EUR",
IT:"EUR",
SK:"EUR",
CH:"CHF",
GB:"GBP",
NO:"NOK"

}

async function detectCurrency(){

try{

let r=await fetch("https://ipapi.co/json/")
let d=await r.json()

let cur=currencyMap[d.country]||"USD"

document.getElementById("balance").textContent="0 "+cur

}catch{

document.getElementById("balance").textContent="0 USD"

}

}

detectCurrency()