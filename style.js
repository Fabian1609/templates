const table = document.getElementById("rooms");

const allButton = document.getElementById("allButton");
const horrorButton = document.getElementById("horrorButton");
const addButton = document.getElementById("addButton");
const updateButton = document.getElementById("updateButton");
const deleteButton = document.getElementById("deleteButton");

const title = document.getElementById("title");
const message = document.getElementById("message");

const roomId = document.getElementById("roomId");
const roomName = document.getElementById("roomName");
const roomGenre = document.getElementById("roomGenre");
const roomHorror = document.getElementById("roomHorror");
const roomLiveActor = document.getElementById("roomLiveActor");


function loadRooms(url) {
    fetch(url)
        .then(response => response.json())
        .then(rooms => {

            // GET: hier ergänzen

        });
}


function getRoomData() {
    return {
        name: roomName.value,
        genre: roomGenre.value,
        horror: Number(roomHorror.value),
        live_actor: Number(roomLiveActor.value)
    };
}


function addRoom() {
    // POST: hier ergänzen
}


function updateRoom() {
    // PUT: hier ergänzen
}

function deleteRoom() {
    // DELETE: hier ergänzen
}


allButton.addEventListener("click", function () {
    // GET: hier ergänzen
});


horrorButton.addEventListener("click", function () {
    // GET: hier ergänzen
});


addButton.addEventListener("click", function () {
    addRoom();
});


updateButton.addEventListener("click", function () {
    updateRoom();
});

deleteButton.addEventListener("click", function () {
    deleteRoom();
});

// Beim Öffnen der Seite alle Räume laden
// hier ergänzen