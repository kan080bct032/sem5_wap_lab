/*
// console.log("Hello world");

// part1 

function vartest() {
    if (true) {
        var a = 5;
    }
    console.log(a);
}

// vartest();


function lettest() {
    if (true) {
        let b = 10;
    }
    console.log(b);
}
// lettest();


var a = 1;
a = 2;

// console.log(a);

let b = 3;
b = 4;  //mutable
// console.log(b);

const c = 5;
// c = 6;  //non mutable
// console.log(c);


// for (let i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
// } 

/*

for ( fruit of fruits ) {    
    console.log(fruit);
    }
    
    */

// fruits.map(i => console.log(i));

function sum(x, y) {
    return x + y;
}

// console.log( sum(5, 10) );



// const multiply = (x, y) => {
//     return x * y;
// };
// console.log( multiply(5, 10) );



fruits = ["apple", "banana", "mango", "orange", "grapes", "pineapple"];

frt = ["orange", "grapes", "pineapple"];
// const evenindex = (arr) => {
//     const result = [];
//     let j = 0;
//     for (let i = 0; i < arr.length; i++) {
//         if (i % 2 === 0) {
//             result[j] = arr[i];
//             j++;
//         }
//     }
//     for (let k = 0; k < result.length; k++) {
//         console.log(result[k]);
//     }
// }

// console.log(evenindex(fruits));

// fruits.map((item, index) => {if (index % 2 === 0) console.log(item)});

fruits.map(i => {if( i % 2 ===0 ) console.log(i)});

// .filter =  map + if condition
// .map = for loop 

// const filterEvenIndex = fruits.filter((item, index) => index % 2 === 0);
// console.log(filterEvenIndex);


const sums = (x, y) => { return x + y } ;


const a = () => { b(); };
const b = () => { c(); };
const c = () => { d(); };
const d = () => { console.log(sums(5,10)); };


// a();

function input(action) {

//   console.log("<input type=\"" + action + "\"/>");
}


// console.log(...fruits, ...frt);

// input("submit");

// console.log(...fruits)






