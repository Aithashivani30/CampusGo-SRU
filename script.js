let map, directionsService, directionsRenderer;

function initMap() {
  const sruMainGate = { lat: 18.093078056168, lng: 79.46981440075446 };

  map = new google.maps.Map(document.getElementById("map"), {
    zoom: 16,
    center: sruMainGate,
  });

  directionsService = new google.maps.DirectionsService();
  directionsRenderer = new google.maps.DirectionsRenderer();
  directionsRenderer.setMap(map);
  directionsRenderer.setPanel(document.getElementById("directionsPanel"));
}

function showRoute() {
  const destinations = {
    cse: { lat: 18.088605227809378, lng: 79.46942551175711 },
    temple: { lat: 18.086807712038972, lng: 79.46863700732432 },
    garden: { lat: 18.089500, lng: 79.470500 } // Example location
  };

  const selected = document.getElementById("destination").value;
  const destination = destinations[selected];
  const sruMainGate = { lat: 18.093078056168, lng: 79.46981440075446 };

  const request = {
    origin: sruMainGate,
    destination: destination,
    travelMode: 'WALKING'
  };

  directionsService.route(request, (result, status) => {
    if (status === "OK") {
      directionsRenderer.setDirections(result);
    } else {
      alert("Directions request failed: " + status);
    }
  });
}
