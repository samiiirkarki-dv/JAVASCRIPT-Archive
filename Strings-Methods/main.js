// Strings = allow you to manipulate and work with text (strings)



// let userName = "samir karki"; // s = 0 , a = 1 ....

// console.log(userName.charAt(5));  // O/P:[ K ]

// console.log(userName.indexOf("m")); //  O/P: [ 2 ]

 // console.log(userName.lastIndexOf("i"));  // starts counting from last as it name lastIndex

 // console.log(userName.length);  // shows the length of a string like the lenth of userName is 10.

//  userName = userName.trim();
//  console.log(userName); // cuts of the blank spaces at the end and strating;

// userName = userName.toUpperCase();  // makes the strings in capita letter like SAMIR KARKI;
// console.log(userName);

// userName = userName.toLowerCase(); //  makes the strings in small letters l;
// console.log(userName); 

 // userName = userName.repeat(9); // makes the strings repeat as much as you need the (2) represts the times of repeat
 // console.log(userName);


//  let userName =" samir karki";
 // let result = userName.startsWith(" "); // determines wheather the strings start with space or not if it is then the result will
 // console.log(result);                   // true if not then false


//  let userName ="samir karki";          // this whole example shows that if the username or strings have space then show the         
  //  let userName ="  samir karki";                            //  message if not  then show them a username
// let result = userName.startsWith(" ");
//                                                   
// if(result) {
//console.log("The username can't begin with ' '");
// } else {
//    console.log(userName);
// }

//  let userName ="samir karki     ";     // same as strart with of there is gap or space at the last of username or string then      
//    let userName ="samir karki";                        //  then show them a message or if not give me the username or result
//  let result = userName.endsWith(" ");
                                                  
// if(result) {
// console.log("The username can't end with ' '");
// } else {
//    console.log(userName); 
// }   




// let userName = "samir karki";  // it shows if there is space betwwen username or strins like samir karki if that then 
//                                       shows them a message if not then show them the username;
// let userName =  "samirkarki"
//   let result = userName.includes(" ");
                                                  
// if(result) {
// console.log("The username can't include with ' '");
// } else {
//    console.log(userName); 
// }   


// let phoneNumber = "1223-3455-66";
// phoneNumber = phoneNumber.replaceAll("-", "*");  // this helps to replace charcter with differrnt strings like anything
//                                                  like i replace - to * .
// console.log(phoneNumber);

// let phoneNumber = "4567-567-868";
// phoneNumber = phoneNumber.padStart(15, "0"); // it checks how many numbers are missing then it repace with whatever strings you 
//                                                provide like the example "0"; also the -  also counts. ( at the starting)
// console.log(phoneNumber);

// let phoneNumber = "123-456-779"            // it checks how many numbers are missing then it repace with whatever strings you 
//                                              provide like the example "0"; also the (-)  also counts. ) at the end
// phoneNumber = phoneNumber.padEnd(15, "0");
// console.log(phoneNumber);

