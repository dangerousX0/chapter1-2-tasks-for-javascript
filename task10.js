/* task 10
Ask the user to choose a shape:
 Triangle
 Square
 Ask for the number of rows.
 Print the chosen shape using #

*/
let desire=prompt("Do you want a triangle or square?")
let rows=Number(prompt("please enter the number of the rows"));
if(desire==="triangle"){
for(let i=1;i<=rows;i++){
    console.log('#'.repeat(i));
}
}else if(desire==="square"){
for(let i=1;i<=rows;i++){
    console.log("#".repeat(rows));
}
}
