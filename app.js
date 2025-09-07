const geocode = require('./geocode');
const forecast = require('./forecast');

const address = process.argv[2]

if(!address)
{
  console.log("Please enter an address")
}

else
{

  geocode(address, (error, data) => {
  if (error) {
    return console.log('Error:', error);
  }

  console.log('Geocode Data:', data);

  forecast(data.latitude, data.longitude, (error, forecastData) => {
    if (error) {
      return console.log('Forecast Error:', error);
    }

    console.log('Forecast:', forecastData);
  });
});

}


