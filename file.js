const fs = require('fs');
// fs.writeFile("sample.txt","This is a sample file created",(err) => {
//     console.log(err);
//     console.log("File created successfully");
// })
fs.appendFile("sample.txt","\nThis is appended text",(err) => {
    console.log(err);
});