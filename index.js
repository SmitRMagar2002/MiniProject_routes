const http  = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
   const method = req.method;
   const url = req.url;
   const log = `\n[${new Date()}]: ${method} ${url}`;
   fs.appendFileSync('log.txt',log,'utf-8')

   switch(method) {
        case 'GET':
            switch (url) {
            case'/':
            res.writeHead(200).end('Welcome to the Home Page');
            break;
            }
            switch(url) {
            case'/about':
            res.writeHead(200).end('Welcome to the About Page');
            break;
            }
        
        case 'POST':
            switch (url) {
            case'/tweet':
            res.writeHead(201).end('You have posted a tweet');
            break;
            }
        }
    return res.writeHead(404).end('Not Found');

    });

server.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});