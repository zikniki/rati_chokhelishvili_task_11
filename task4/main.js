// 4) დაწერე http სერვერი და გამოდგი 3 ენდფოინითი (/animals,/cars,/motorcycle)

const http = require("http");

const Html = (text) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${text}</title>
  <style>
    html, body {
      height: 100%;
      margin: 0;
    }
    body {
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: #282c34; /* same background */
      color: #ffcc00; /* same text color */
      font-size: 60px;
      font-family: Arial, sans-serif;
    }
  </style>
</head>
<body>
  <div>${text}</div>
</body>
</html>
`;

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });

    if(req.url === "/animals") {
        res.write(Html("Animals"));
    } 
    else if(req.url === "/cars") {
        res.write(Html("Cars"));
    } 
    else if(req.url === "/motorcycle") {
        res.write(Html("Motorcycle"));
    } 
    res.end();
});

server.listen(8080, () => {
    console.log("Server running on http://localhost:8080/animals");
});
