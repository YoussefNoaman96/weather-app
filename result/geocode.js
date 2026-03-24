const request = require('request');

const geocode = (address, callback) => {
    const geocodeUrl = 'https://api.mapbox.com/geocoding/v5/mapbox.places/' + address + '.json?access_token=pk.eyJ1IjoiaXNsYW0yODQiLCJhIjoiY2wwamEzNmFhMGFtNTNkb3pqaXk4bXNnYSJ9.qYlrWIqo41gXgNNc4h8yIw'

    request({url : geocodeUrl, json : true}, (error, response) => {
        if(error) {
            callback('Unable to connect to geocoding service!', undefined) 
        }else if(response.body.message) {
            callback(response.body.message, undefined)
        }else if(response.body.features.length === 0) {
            callback('Unable to find location. Try another search.', undefined)
        }else {
            const longitude = response.body.features[0].center[0];
            const latitude = response.body.features[0].center[1];
            
            callback(undefined, {
                longitude,
                latitude
            });
        }
    })
}

module.exports = geocode