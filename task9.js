/*task 9, 
 Ask the user to enter their age.
 Print:
 "Child" if age < 13.
 "Teenager" if 13 ≤ age ≤ 19.
 "Adult" if age ≥ 20
 */
let age=Number(prompt("please enter your age"));
if(age<13) console.log("You are a child");
else if(age>=13 && age <=19) console.log("you are a teenager");
else console.log("you are an adult");
       