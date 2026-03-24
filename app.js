// const request = require('request');
const express = require('express');
const app = express();
const port = process.env.PORT || 5000;

const path = require('path');
app.use(express.static(path.join(__dirname, 'public')))
app.set('view engine', 'hbs')

const geocode = require('./result/geocode');
const forecast = require('./result/forecast');


app.get('/', (req, res) => {
    res.render('index');
});

app.get('/Weather' , (req, res) => {
    if(!req.query.address) {
        return res.send({
            error : 'You must provide an address'
        })
    }
    geocode(req.query.address, (error, data) => {
        if(error) {
            return res.send({ error })
        }
        forecast(data.longitude , data.latitude, (error, forecastData) => {
            if(error) {
                return res.send({ error })
            }
            res.send({
                location: req.query.address,
                forecast: forecastData,
                longitude: data.longitude,
                latitude: data.latitude
            })
        })
    })
})
/////////////////
app.listen(port, () => { 
    console.log(`Server is running on port ${port}`)
})
