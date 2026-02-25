const http = require('http');

const server = http.createServer(
    
    (req, res) => {
        console.log("Damien me saoule, beaucoup beaucoup, mais ne lui dite rien")
        console.log(res, req)

    res.statusCode = 405;
    res.setHeader('Content-Type', 'text/plain');
    res.end('There is nothing to see here, go away!');
});
const [ip, port] = '0.0.0.0:80'.split(':');

const os = require("os");
const hostname = os.hostname();
server.listen(port, ip, () => {
    console.log(`Server '${hostname}' listening on
'http: /${ip}:${port}'`);
});