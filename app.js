const express = require("express")
const path = require('path')

const app = express();

app.use('/css', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/css')))
app.use('/js', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/js')))
app.use('/js', express.static(path.join(__dirname, 'node_modules/jquery/dist')))
app.use('/js', express.static(path.join(__dirname, 'node_modules/p5/lib')))

app.use(express.static(path.join(__dirname, 'public')));


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, 'views/index.html'))
});

app.get("/tarea", (req, res) => {
  res.sendFile(path.join(__dirname, 'views/tarea.html'))
});

app.get("/escenario", (req, res) => {
  res.sendFile(path.join(__dirname, 'views/escenario.html'))
});

app.get("/juego", (req, res) => {
  res.sendFile(path.join(__dirname, 'views/juego.html'))
});


app.get("/cubo", (req, res) => {
  res.sendFile(path.join(__dirname, 'views/cubo.html'))
});

app.get("/estrella", (req, res) => {
  res.sendFile(path.join(__dirname, 'views/estrella.html'))
});

app.get("/estrella2", (req, res) => {
  res.sendFile(path.join(__dirname, 'views/estrella2.html'))
});

app.get("/fractal", (req, res) => {
  res.sendFile(path.join(__dirname, 'views/fractal.html'))
});

app.get("/3d", (req, res) => {
	res.sendFile(path.join(__dirname, 'views/3d.html'));
});

app.get("/plano", (req, res) => {
	res.sendFile(path.join(__dirname, 'views/plano.html'));
});

app.get("/bob", (req, res) => {
  res.sendFile(path.join(__dirname, 'views/bob.html'));
});

app.get("/peleas", (req, res) => {
  res.sendFile(path.join(__dirname, 'views/peleas.html'));
});

app.get("/kevin", (req, res) => {
  res.sendFile(path.join(__dirname, 'views/kevin.html'));
});

app.get("/pelea", (req, res) => {
  res.sendFile(path.join(__dirname, 'views/pelea.html'));
});

app.listen(5000, () => {
  console.log('Listening on port ' + 5000);
});