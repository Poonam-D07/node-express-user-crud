const  express = require('express');
const app = express();

app.use((req, res, next) => {
    console.log('Middleware first ');
    next();
});

app.use((req, res, next) => {
    console.log('Middleware second ');
    // next();
});

app.get( '/', (req, res) => {
 console.log('Route handler');
 res.send('Done');
});

app.listen(4000, () => console.log('http://localhost:4000'));


// const logger = (req, res, next) => {
//   console.log(`${req.method} ${req.url}`);
//   next();
// };