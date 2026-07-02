// writefile ----> to create a file
// appendFile ---> to append the file with some data
// copyFile -----> to copy the file and save it to another location
// rename -------> to change the file name
// unLink ----> to delete the file 
// rmdir -----> to delete the directory

const fs = require('fs');

fs.rmdir("./copyFile", {recursive: true}, function(err){
    if(err) console.log(err.message);
    else console.log("Directory removed(DELETED) successfully!!!");
})