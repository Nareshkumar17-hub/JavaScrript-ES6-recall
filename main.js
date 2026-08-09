// Object ES6 Recall

const user = {
      Name : "Naresh kumar",
      age: 20 , 
      hobbies : ["coding" , "watching movies" , "crafting" , "singing"],
      wannabe: "Tony stark"
     
     
 } 
 
const JobDiscription  = {
    jobName : "Full stack devloper" , 
    skills : ['html' , "css" , "javascript" , "reactJS" , "Tailwind css"], 
    salaryExpectation : "7LPA"
} 

Object.assign(user , JobDiscription) //merge the object 
const coppied = Object.assign({} , user)// copies the object 
user.Name = "Naresh Kumar R S" // it wont change the ccoppied version because we change  the name after copying the object 

delete user.wannabe // it deletes the  property 

console.log(user)




 // object destructuring 
 const user = {
     name : "naresh",
     age : 21 
     
     
     
 }
 
 const {name : firstName , lastname ="kumar"} = user
 
 // we can change the key property name in this destructing method and asign default value 
 
 console.log(lastname)





// object deSTRUCTURING   



// using rest operator 
let favcharacters  ;

({favcharacters1 ,...rest} ={
    favcharacter1 : "tony stark" , 
    favcharacter2 : "peter parker" 
} );

console.log(rest) 

// object destructuring in function 

   const student = {
       name : "naresh kumar ",
       age : 20 , 
       location: "asgard"
   }
   
 function fav({name , age , location}) {
     
     console.log(` this is ${name} and im ${age} years old ,and im from ${location}`)
     
 }
 
 fav(student)







  // call back function  
  
  //call bback function is a simpley calling a function inside the function...
  function greet() {
      
      console.log(" wellcome")
      
      
} 



setTimeout(greet , 5000)


function response() {
    console.log("waiting for your response...");
}

function executeSomething(after)  {
    console.log("what took so long to reply ?") ;
    setTimeout(after , 1000);
}

executeSomething(response);


/*Task 🧠

Build a program that:

Starts with the name "Thirisha".
Prints Hello, Thirisha.
Waits 2 seconds.
Then prints The doctor is ready.
Waits 3 seconds.
Then prints Please come inside, Thirisha.
Use callbacks to control the order.
Pass "Thirisha" between the functions using parameters.
Don't use Promises or async/await.*/ 

 
 
 function ready( name ,  meet) {
     console.log("docter is ready") ; 
     setTimeout(() => {
         
         meet(name)
         
         
     } , 3000)
 }   
 
 function meeting(name) {
     console.log(`please come inside  ,${name} `)
 }
 

 
 function greeting(name , inside , meet) {
     console.log(`hello ,${name}`) ;
     setTimeout(() => {
         
         inside(name ,meet)
         
         
         
     } , 2000 ,);
 } 
 
 function run(name , inside  , meet) {
     greeting(name , inside , meet)
 } 
 
 run("tirisha" , ready , meeting)



 function completed() {
       console.log("download completed")
   }
 
 
 function  download(download) {
     console.log("downloading....");
     setTimeout(download , 5000)
 } 
 
 
 function run(completed) { 
     download(completed)
     
 }
 
 run(completed)
 
  




