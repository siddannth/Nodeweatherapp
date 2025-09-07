const request = require('request')

const API_KEY = '0X4WKV4hNOMdxNVy80zC'


const geocode = (address,callback) => {

     const url = `https://api.maptiler.com/geocoding/${encodeURIComponent(address)}.json?key=${API_KEY}`
  
     request({url:url , json:true} , (error,response) => {

        if(error)
        {
            callback('unable to connect to location services', undefined)

        }

        else if(!response.body.features || response.body.features.length === 0)
        {
            callback('unable to find loc' , undefined)
        }

        else
        {
            callback(undefined , {
            "latitude" : response.body.features[0].geometry.coordinates[1],
            "longitude" : response.body.features[0].geometry.coordinates[0]

            })
            

        }

     })

}

module.exports = geocode


 
  
