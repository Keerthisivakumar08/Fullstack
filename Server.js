const http = require('http');
let data = [];
http.createServer((req, res) => {
    if (req.method == 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk;
        });
        req.on('end', () => {
            let findData = JSON.parse(body);
            data.push(findData);
            console.log(data);
            res.statusCode = 200;
            res.end('Data Inserted')
        });
    }
    if (req.method === 'GET') {
        if (req.url === "/getStudenByroll_no") {
            let body = '';
            req.on('data', chunk => {
                body += chunk;
            });
            req.on('end', () => {
                if (body) {
                    let parsed = JSON.parse(body);
                    if (parsed.roll_no) {
                        let result = data.find(s => s.roll_no === parsed.roll_no);
                        res.end(JSON.stringify(result || {}));
                        return;
                    }
                }
            });
        }
        else {
            res.end(JSON.stringify(data));
        }
    }
    if (req.method == 'DELETE') {
        let body = '';
        req.on('data', chunk => {
            body += chunk;
        });
        req.on('end', () => {
            let parsed = JSON.parse(body);
            let index = data.findIndex(s => s.roll_no === parsed.roll_no);
            data.splice(index, 1);
            console.log(data);
            res.end('Data Deleted');
        });
    }
    if (req.method == 'PUT') {
        let body = '';
        req.on('data', chunk => {
            body += chunk;
        });
        req.on('end', () => {
            let parsed = JSON.parse(body);
            let index = data.findIndex(s => s.roll_no === parsed.roll_no);
            data[index] = parsed;
            console.log(data);
            res.end('Data Updated');
        });
    }
}).listen(3000);

