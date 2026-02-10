
maptilersdk.config.apiKey = mapApiKey;
const map = new maptilersdk.Map({
container: 'map', // container's id or the HTML element to render the map
style: 'streets-v2',
center: coordinates, // starting position [lng, lat]
zoom: 9, // starting zoom
});

new maptilersdk.Marker({ color: "#fe424d" })
.setLngLat(coordinates)
.setPopup(new maptilersdk.Popup({offset: 40}).setHTML(`<h5>${mapTitle}</h5><p>${mapLocation}</p>`))
.addTo(map);