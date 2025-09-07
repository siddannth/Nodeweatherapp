const request = require('request');


const forecast = (latitude, longitude, callback) => {
  const url = 'http://api.weatherstack.com/current?access_key=adabef00827ae5d7f5b9a36b9c832d27&query=' + latitude + ',' + longitude + '&units=f';

  request({ url: url, json: true }, (error, response) => {
    if (error) {
      callback('Unable to connect to weather service', undefined);
    } 
    else if (response.body.error) {
      callback('Unable to find location', undefined);
    } 
    else {
      const current = response.body.current;
      callback(undefined, `It is currently ${current.temperature} degrees and ${current.weather_descriptions[0]}.`);
    }
  });
};

module.exports = forecast;
