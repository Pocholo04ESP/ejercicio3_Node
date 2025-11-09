const http = require("http");
const fs = require("fs");
const { URL } = require("url");

const server = http.createServer(async (req, res) => {
	const txt = await fs.promises.readFile("diccionario.txt", "utf-8");
	const palabras = txt.split(",");
	const url = new URL(req.url, `http://${req.headers.host}`);
	let x = parseInt(url.searchParams.get("x"));
	if (isNaN(x) || x <= 0) x = 3;

	let seleccionadas = [];
	for (let i = 0; i < x; i++){
		const indice = Math.floor(Math.random()*palabras.length);
		seleccionadas.push(palabras[indice]);
	}
	const contrasenna = seleccionadas.join("");
	res.writeHead(200, {"Content-type": "text/html; charset=utf-8"});
	res.end(`<h1>Ejercicio 3 de Node: generar una contraseña</h1><p>${contrasenna}</p>`);
});

server.listen(3000, () => {
	console.log("Servidor escuchando en http://localhost:3000");
});
