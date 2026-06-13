import React from 'react'

function Carcard({car}) {
    return (
        <div className="card shadow-sm my-5" style={{ width: "18rem" ,height:"35 rem" }}>
            <img
               style={{height:"15rem" }}   
                src={car.image}
                className="card-img-top"
                alt={`${car.make} ${car.model}`}
                
            />
            <div className="card-body">
                <h5 className="card-title">
                    {car.make} {car.model} ({car.year})
                </h5>
                <p className="card-text">
                    Price: ${car.price} <br />
                    Mileage: {car.mileage} miles <br />
                    Fuel: {car.fuel_type} | Transmission: {car.transmission}
                </p>
            </div>
        </div>
    )
}

export default Carcard