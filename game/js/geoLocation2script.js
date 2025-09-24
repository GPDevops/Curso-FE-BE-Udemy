
function getLocation() {
    navigator.geolocation.getCurrentPosition(onSuccess);
    }
function onSuccess(position) {
    let name = prompt('Indicame tu nombre: ');
    document.getElementById('output').innerHTML = "Hola: " + name+ ", " + "Esta tu ubicacion: " + "Latitud: " +position.coords.latitude+ " " + " Longitud: " + position.coords.longitude;
    }

