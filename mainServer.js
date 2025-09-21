const fs = require("fs")
const http = require('http')
const PORT = 3000
const server = http.createServer((request, response) => {
    response.writeHead(200, {'Content-Type': "text/html"})
    fs.readFile('index.html', (error, data) => {
        if(error){
            response.writeHead(404)
            response.write("Error: File Not Found")
        } else {
            response.write(data)
        }
        response.end()
    })
})

server.listen(PORT, (error)=> {
    if(error){
        console.log(error)
    } else {
        console.log(`Server is running in PORT: ${PORT}`)
    }
})