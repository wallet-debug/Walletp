const words={

en:{
balance:"Available Balance"
},

es:{
balance:"Saldo Disponible"
}

}

function translate(){

let lang=navigator.language.slice(0,2)

if(!words[lang])lang="en"

document.querySelectorAll("[data-lang]").forEach(el=>{

el.textContent=words[lang][el.dataset.lang]

})

}

translate()