/*task 6Print numbers from 1 → 100.
 Replace:
 Numbers divisible by 3 with 
"Fizz" .
 Numbers divisible by 5 with 
"Buzz" .
 Numbers divisible by both 3 and 5 with 
"FizzBuzz" */

for(let x=0;x<=100;x++){
      if(x%3===0 && x%5===0) console.log("FizzBuzz");

    else if(x%3===0)console.log("fizz");
   else if(x%5===0) console.log("Buzz");  
}