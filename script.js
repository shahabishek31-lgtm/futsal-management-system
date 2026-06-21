let futsals = [
    {name: "Arena 1", img: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d"},
    {name: "Arena 2", img: "https://images.unsplash.com/photo-1508098682722-e99c643e7f0b"},
    {name: "Arena 3", img: "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a"},
    {name: "Arena 4", img: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47"},
    {name: "Arena 5", img: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9"},
    {name: "Arena 6", img: "https://images.unsplash.com/photo-1508098682722-e99c643e7f0b"}
];

let selectedArena = "";

function loadFutsals() {
    let container = document.getElementById("futsalList");

    futsals.forEach(f => {
        let card = `
        <div class="card">
            <img src="${f.img}">
            <div class="card-body">
                <h3>${f.name}</h3>
                <p>Rs.1500/hour</p>
                <button onclick="openBooking('${f.name}')">Book Now</button>
            </div>
        </div>`;
        container.innerHTML += card;
    });
}

function openBooking(name) {
    selectedArena = name;
    document.getElementById("arenaName").innerText = name;
    document.getElementById("bookingModal").style.display = "block";
}

function confirmBooking() {
    let slot = document.getElementById("timeSlot").value;

    alert("✅ Booked " + selectedArena + " at " + slot);

    document.getElementById("bookingModal").style.display = "none";
}

loadFutsals();