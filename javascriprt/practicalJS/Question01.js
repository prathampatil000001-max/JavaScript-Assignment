// a)Use setTimeout()to print"Good Morning"after 2 seconds.Use
// output:good morning
setTimeout(() => {
    console.log("Good Morning");
}, 2000);

// b)Use sort on a copy to arrannge the fruits alphabetical 
// output:[Apple,Banana,Kiwi,Banana]
const fruits = ["Banana", "Apple", "Kiwi", "Banana"];
const sortedFruits = [...fruits].sort();

console.log(sortedFruits);

// c)Use splice on a copy to replace "Kiwi" with grapes
// output[mango apple grapes banana]
const fruitList = ["mango", "apple", "Kiwi", "banana"];
const updatedFruitList = [...fruitList];
updatedFruitList.splice(2, 1, "grapes");

console.log(updatedFruitList);

// d)Use Map()to covert every fruit name to capital letters
// output["MANGO APPLE KIWI BANANA"]
const capitalizedFruits = fruitList.map(fruit => fruit.toUpperCase());

console.log(capitalizedFruits);

// e)use Filter to get names longer than 4 lettres
// output [mango apple ,banana]
const longFruitNames = fruitList.filter(fruit => fruit.length > 4);

console.log(longFruitNames);



