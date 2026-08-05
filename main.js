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
 
 console.log(lastname
