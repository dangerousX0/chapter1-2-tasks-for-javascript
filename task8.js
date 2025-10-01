/*task8, Create a variable size 
The program should print a grid according to the value of 
size (e.g., 4×4 or 10×10) */

let size =Number(prompt("enter a number to build a grid "));
for(let i=1;i<=size;i++){
    if(i%2===0) console.log(" #".repeat(size));
    else console.log("# ".repeat(size));
}