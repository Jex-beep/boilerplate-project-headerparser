// index.js
// where your node app starts

require('dotenv').config();
var express = require('express');
var cors = require('cors');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC
app.use(cors({ optionsSuccessStatus: 200 })); // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get('/', function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// example API endpoint (kept for reference)
app.get('/api/hello', function (req, res) {
  res.json({ greeting: 'hello API' });
});

// ===== Your Request Header Parser Microservice =====
app.get('/api/whoami', function (req, res) {
  const ipaddress = req.headers['x-forwarded-for']?.split(',')[0] || req.ip;
  const language = req.headers['accept-language'];
  const software = req.headers['user-agent'];

  res.json({
    ipaddress,
    language,
    software
  });
});

// listen for requests :)
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});

