// String SLicing = creating a substring
//                from a portion of another string

//              string.slice(start, end)

// const fullName = "samir karki";
// let firstName = fullName.slice(0, 5); // s a m i r   k a r k i  
//                                          0 1 2 3 4 5 6 7 8 9 10  


// let lastName = fullName.slice(6, 12);

// let firstLetter = fullName.slice(0,1);
// let lastLetter = fullName.slice(10, 12);  // the first one shows the index and second number shows the total letter including ( - )
// let lastLetter = fullName.slice(-1);
// console.log(lastLetter) ;


// const fullName = "Broseph Code";
// let firstName = fullName.slice(0, fullName.indexOf(" "));
// let lastName = fullName.slice(fullName.indexOf(" "));

// console.log(firstName);
// console.log(lastName);

const email = "Bro1@gmail.com";
let userName = email.slice(0, email.indexOf("@"));
// let extension = email.slice(email.indexOf("@"));
let extension = email.slice(email.indexOf("@") + 1);


console.log(userName);
console.log(extension);

// let practise = email.slice(0, email. indexOf("1"));
// console.log(practise);