const http = require("http");
const dateET = require("./src/dateTimeET");
const pageStart = '<!DOCTYPE html>\n<html lang="et">\n<head>\n\t<meta charset="utf-8">\n\t<title>:)</title>\n</head>\n<body>\n\t';
const pageBody = '<h1>Variste leht</h1>\n\t<p>pole midagi, <a href="https://www.tlu.ee">kooli</a> pärast</p>\n\t<p>:P</p>\n\t<hr>\n\t'
const pageEnd = '\n</body>\n</html>';


http.createServer(function(req, res){
	//console.log("laadimine");
	res.writeHead(200, {"Content-type": "text/html"});
	//res.write(":)");
	res.write(pageStart);
	res.write(pageBody);
	res.write("<p>" + dateET.longDate() + "</p>");
	res.write(pageEnd);
	return res.end();
}).listen(5323);