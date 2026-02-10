const maptilerClient = require('@maptiler/client');

maptilerClient.config.apiKey = process.env.MAP_API_KEY;

async function geocodeAddress(address) {
    const result = await maptilerClient.geocoding.forward(address, { limit: 1 });
    const coordinates = result.features[0].geometry.coordinates;
    
    return {
        longitude: coordinates[0],
        latitude: coordinates[1]
    };
}

module.exports = { geocodeAddress };