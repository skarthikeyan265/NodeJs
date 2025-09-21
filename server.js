const path = require("path")
const promises = require("fs").promises

const fileOperation = async () => {
    try {
        // reading a file
        const data = await promises.readFile(path.join(__dirname,'files',"read.txt"),"utf8")
        console.log(data)

        // create and writing in a new file
        const text = "I'm creating a new file"
        await promises.writeFile(path.join(__dirname, "files", "write.txt"), text)
        console.log("writing was completed")

        // updating and adding a new text
        const newText = "\nI'm happy to read Node.js"
        await promises.appendFile(path.join(__dirname, "files", "write.txt"), newText)
        console.log("updating was completed")

        // rename in write.txt file into newWrite.txt 
        await promises.rename(path.join(__dirname, "files", "write.txt"), path.join(__dirname, "files", "newWrite.txt"))
        console.log("rename was completed")

        // deleting a file
        await promises.unlink(path.join(__dirname, "files", "delete.txt"))
        console.log("deleted a file")
    } catch (err){
        console.error(err)
    }
}

fileOperation()

/*
// // reading file
fs.readFile(path.join(__dirname, 'files', 'read.txt'), "utf8", (err, data) => {
    if (err) throw err;
    console.log(data);
});

// writing a file
const text = "I'm writing a new file"
fs.writeFile(path.join(__dirname, "files", 'write.txt'), text, (err) => {
    if (err) throw err;
    console.log("writing was completed")
    // updating the file 
    const updatedText = ", I'm updating a new text"
    fs.appendFile(path.join(__dirname,"files", "write.txt"), updatedText, (err) => {
        if(err) throw err;
        console.log("updating was completed")
        fs.rename(path.join(__dirname,"files", "write.txt"), path.join(__dirname, 'files', 'newWrite.txt'), (err) => {
        if(err) throw err;
        console.log("rename was completed")
    })
    })
    
}) */

// exit on uncaught error
process.on("uncaughtException", (err) => {
    console.error(`There was an uncaught error: ${err}`)
    process.exit(1);
});




// console.log("Hello, World!")
// console.log(global)

// const os = require("os")

// console.log(os.type())
// console.log(os.version())
// console.log(os.homedir())

// console.log(__dirname)
// console.log(__filename)

// const path = require("path")
// console.log(path.dirname(__filename))
// console.log(path.basename(__filename))
// console.log(path.extname(__filename))
// console.log(path.parse(__filename))