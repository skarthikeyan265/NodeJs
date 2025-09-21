// Adding and Removing a directory 
const fs = require("fs")

// adding a new directory
if(!fs.existsSync("./newDir")){ // checking the directory is already exists or not
    fs.mkdir("./newDir", (err) => {
        if (err) throw err;
        console.log("Directory Created")
    })
}

// removing a directory
if(fs.existsSync("./newDir")){
    fs.rmdir("./newDir", (err) => {
        if (err) throw err;
        console.log("Directory Removed")
    })
}

// exists uncaught error
process.on("uncaughtException", (err) => {
    console.log("Error: ", err);
    process.exit(1);
})