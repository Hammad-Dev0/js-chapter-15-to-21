

// ---Toastify js---

function showToast(text){
    Toastify({
  text: text,
  duration: 3000,
  //   destination: "https://github.com/apvarun/toastify-js",
  newWindow: true,
  close: true,
  gravity: "top", // `top` or `bottom`
  position: "center", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "linear-gradient(to right, #6ba415, #1e5e04 )",
  },
  onClick: function(){} // Callback after click
}).showToast();
}


const cities1=['Patoki','Shahkot','Shorkot','Jaranwala','Jhang']

// ---get value from array

console.log(cities1[4])
// --- psuh method--- (use to add value at the end of array)

cities1.push('Chungi')
console.log(cities1)

// ---pop method--- (use to remove value from end of array)

cities1.pop()
console.log(cities1)

// ---shift method--- (use to remove first value of array)

cities1.shift()
console.log(cities1)

// ---unshift method--- (use to add value at first)
cities1.unshift('Rajana','Quetta')
console.log(cities1)

// --- slice method--- (use to copy of array but not change original array)

let newCities=cities1.slice(0,2)
console.log(cities1)
console.log(newCities)

// ---splice Method--- (use to add , remove and or replace method but change the orignal array )

let newCities1=cities1.splice(0,1,'FDA City');
console.log(cities1)
console.log(newCities1)

// ---Variable Declaration---

const name='Muhammad Hammad Shafique';

const cities=['Faisalabad','Karachi','Lahore','Gojra','Gujranwala','Burewala','Multan','Toba Tek Singh']


const outputButtons=document.querySelector('#output');



// ------------------------------------Assignment Work--------------------------------------


// ---simple alert---
let btn1=document.querySelector('#btn-1');

btn1.addEventListener('click',()=>{
    showToast('this is simple alert')
})

// --------------------------------------------------------------------------------------------------

// ---print my name---

let btn2=document.querySelector('#btn-2');

btn2.addEventListener('click',()=>{
    let value=document.querySelector('#inputText').value;
    if(!value){
        showToast('please enter your name');
        return;
    }
    outputButtons.textContent=value;
})


// --------------------------------------------------------------------------------------------------

// ---print all city---


let btn3=document.querySelector('#btn-3');

btn3.addEventListener('click',()=>{
    outputButtons.innerHTML='';

    for(let i=0;i<cities.length;i++){
        outputButtons.innerHTML +=`${i+1}) ${cities[i]} <br/>`
    }
})


// -----------------------------------------------------------------------------------------------------

// ---add city in list---

let btn4=document.querySelector('#btn-4');

btn4.addEventListener('click',()=>{
    let value=document.querySelector('#inputText').value;

    if(!value){
        showToast('please enter your city name');
        return;
    }
    cities.push(value);
    outputButtons.textContent=`"${value}" has been added successfully😎`
})

// ------------------------------------------------------------------------------------------

// ---genrate table---
let btn5 = document.querySelector('#btn-5');

btn5.addEventListener('click', () => {
    let value = document.querySelector('#inputText').value;

    if (value === "" || isNaN(value)) {
        showToast('Please enter your number');
        return;
    }

    value = Number(value);
    outputButtons.innerHTML = '';

    for (let i = 1; i <= 10; i++) {
        outputButtons.innerHTML += `${value} * ${i} = ${value * i} <br/>`;
    }
});


// ---clear inputText---

 document.querySelector('#clear').onclick=()=>{
    document.querySelector('#inputText').value=''
 }

//  -----------------------------------------------------------------------------------------

// ---clear output---

document.querySelector('#clear1').onclick=()=>{
    outputButtons.innerHTML=''
}


// ----------------------------End Of Assignment----------------------------------------------