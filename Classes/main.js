// Class = (Es6 feature) provides a more structured and cleaner way to 
//         work with objects compared to traditional constructor function
//         ex.static keyword, escaspsulation ,inhertinance

class Product{
    constructor(name, price){
        this.name = name,
        this.price = price
    }

    displayProduct(){
        console.log(`Product: ${this.name}`);
        console.log(`price: $${this.price.toFixed(2)}`);
    }

    calculateTotal(salesTax){
        return this.price + (this.price * salesTax);
    }
}
const salesTax = 0.05;

const Product1 = new Product("Shirt", 78);
const Product2 = new Product("pants", 22.50);
const product3 = new Product("underwear", 100.00);

Product1.displayProduct();
Product2.displayProduct();
product3.displayProduct();

const total1 = Product1.calculateTotal(salesTax);
console.log(`Total price (with tax): $${total1}`);

const total2 = Product1.calculateTotal(salesTax);
console.log(`Total price (with tax): $${total2}`);

const total3 = Product1.calculateTotal(salesTax);
console.log(`Total price (with tax): $${total3}`);










// shirt1.displayProduct();

// class pants{
//     constructor(name, price){
//         this.name = name,
//         this.price = price
//     }

//     displayPants(){
//         console.log(`Product: ${this.name}`);
//         console.log(`Price: $${this.price.toFixed(2)}`);
//     }
// }

// const pant1 = new pants("Halfpants", 88.77);
// pant1.displayPants();

class student{
    constructor(name, rollNum){
        this.name = name,
        this.rollNum = rollNum
    }

    displayMarks(){
        console.log(`Name: ${this.name}`);
        console.log(`Roll Num: ${this.rollNum}`);
    }
}

const student1 = new student("Samir", 38);

student1.displayMarks();