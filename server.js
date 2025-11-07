import express from 'express';

const app = express();
const PORT = 3000;


app.use(express.static('public'));


function checkWorkingHours(req, res, next) {
    const now = new Date();
    const day = now.getDay(); 
    const hour = now.getHours();

    if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
        next(); 
    } else {
        res.send('<h1>Sorry, the website is only available Monday to Friday from 9 AM to 5 PM.</h1>');
    }
}

app.use(checkWorkingHours);


app.set('view engine', 'ejs');


app.get('/', (req, res) => {
    res.render('home');
});

app.get('/services', (req, res) => {
    res.render('services');
});

app.get('/contact', (req, res) => {
    res.render('contact');
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
