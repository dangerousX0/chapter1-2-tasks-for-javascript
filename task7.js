//task 7, Print an 8×8 grid like a chessboard using # and spaces

for(let y=1;y<=8;y++){

if (y%2===0)console.log(" #".repeat(8));
else console.log("# ".repeat(8));
}