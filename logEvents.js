const { format } = require("date-fns");
const {v4: uuid} = require("uuid")

const fs = require("fs")
const promises = require("fs").promises
const path = require("path")

const logEvents = async (message) => {
    const dateTime = `${format(new Date(), 'dd/MM/yyyy\tHH/mm/ss')}`
    const logItem = `${dateTime}\t${uuid()}\t${message}`
    console.log(logItem)
    try {
        if(!fs.existsSync(path.join(__dirname,"logs"))){
            await promises.mkdir(path.join(__dirname,"logs"))
        }
        await promises.appendFile(path.join(__dirname,"logs", "eventFile.txt"), logItem)
    } catch (err){
        console.error(err)
    }
}

process.on("unCaughtException", err => {
    console.error(`There was an uncaught error: ${err}`)
    process.exit(1)
})

module.exports = logEvents