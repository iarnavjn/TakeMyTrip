const destination = document.getElementById("destination");
const results = document.getElementById("results");
const bookingModal = document.getElementById("bookingModal");
const bookingMessage = document.getElementById("bookingMessage");

// Load destinations
fetch("http://localhost:8080/api/destinations")
.then(response => response.json())
.then(data => {

    destination.innerHTML =
        `<option value="">Choose Destination</option>`;

    data.forEach(city => {

        destination.innerHTML +=
        `<option value="${city}">${city}</option>`;

    });

})
.catch(() => {

    destination.innerHTML =
    `<option>Unable to load destinations</option>`;

});

// Search Flights

function searchFlights(){

    const dest = destination.value;

    if(dest===""){

        alert("Please select a destination.");

        return;
    }

    results.innerHTML = `
        <div class="loading">
            <h2>Searching Flights...</h2>
        </div>
    `;

    fetch(`http://localhost:8080/api/flights?dest=${dest}`)

    .then(response => response.json())

    .then(data => {

        results.innerHTML = "";

        if(data.length===0){

            results.innerHTML = `
                <div class="flight">
                    <h2>No Flights Found 😔</h2>
                    <p>Please try another destination.</p>
                </div>
            `;

            return;
        }

        data.forEach(flight=>{

            results.innerHTML += `

            <div class="flight">

                <h3>✈ ${flight.name}</h3>

                <p><strong>Destination:</strong> ${dest}</p>

                <p>🛫 Departure : ${flight.depart}</p>

                <p>🛬 Arrival : ${flight.arrive}</p>

                <p style="font-size:22px;
                          color:#0a66c2;
                          font-weight:bold;">

                    ₹${flight.fare}

                </p>

                <button onclick="book('${flight.name}',${flight.fare})">

                    Book Now

                </button>

            </div>

            `;

        });

    })

    .catch(()=>{

        results.innerHTML = `
        <div class="flight">

            <h2>⚠ Server Error</h2>

            <p>Unable to connect to backend.</p>

        </div>
        `;

    });

}

// Booking

function book(name,fare){

fetch("http://localhost:8080/api/book",{

    method:"POST",

    headers:{

        "Content-Type":"application/json"

    },

    body:JSON.stringify({

        customerName:"Guest",

        destination:destination.value,

        flightName:name,

        passengers:1,

        totalFare:fare

    })

})

.then(response=>response.json())

.then(()=>{

    bookingMessage.innerHTML=`

        <strong>Flight:</strong> ${name}<br><br>

        <strong>Destination:</strong> ${destination.value}<br><br>

        <strong>Total Fare:</strong> ₹${fare}<br><br>

        Thank you for choosing <b>TakeMyTrip!</b>

    `;

    bookingModal.style.display="flex";

})

.catch(()=>{

    alert("Booking Failed");

});

}

// Close Modal

function closeModal(){

    bookingModal.style.display="none";

}

// Close if user clicks outside

window.onclick=function(event){

    if(event.target==bookingModal){

        bookingModal.style.display="none";

    }

}