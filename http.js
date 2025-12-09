const http = require('http');
const port = 3000;

const server = http.createServer((req, res) => {
    console.log(`Server is running on port ${port}`);
    res.write("Hello from Node server");
    res.end();
});

server.listen(port, () => {
    console.log(`Server started at http://localhost:${port}`);
});
// http.get('/getserver', (req,res) => {
//     res.write("Hello");
//     res.end();
// });