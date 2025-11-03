/*
let mynums = [1, 2, 3, 4, 5, 6];

let newarray = [];

for ( let i = 0; i < mynums.length; i++) {
    newarray.push(mynums[i] + mynums[i]);
}

console.log(newarray);

let addself = mynums.map(function(elment, index, array) {
    return elment + elment;
}, 10);

console.log(addself);
*/

/*
let nums = [10, 20, 15, 30];

let add = nums.reduce(function (acc, current, index, arr) {
    console.log(`Acc => ${acc}`);
    console.log(`Current Element => ${current}`);
    console.log(`Current Element Index => ${index}`);
    console.log(`Array => ${arr}`);
    console.log(acc + current);
    console.log(`##########`);
    return acc + current;
})

console.log(add);
*/

/*
let allLis - document.querySelectorAll("ul li");

allLis.forEach(function (ele) {
    ele.onclick = function () {
        allLis.forEach(function (ele) {
            ele.classList.remove("active");
        })
        this.classList.add("active");
    }
});
*/


