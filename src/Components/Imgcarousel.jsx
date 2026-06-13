import { useState, useEffect } from "react";

const cars = [
  {
    make: "Toyota",
    model: "Camry",
    year: 2023,
    price: 28000,
    mileage: 12000,
    fuel_type: "Gasoline",
    transmission: "Automatic",
    color: "White",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&q=80"
  },
  {
    make: "Honda",
    model: "Civic",
    year: 2022,
    price: 24000,
    mileage: 18000,
    fuel_type: "Gasoline",
    transmission: "Automatic",
    color: "Blue",
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&q=80"
  },
  {
    make: "Ford",
    model: "Mustang",
    year: 2023,
    price: 42000,
    mileage: 5000,
    fuel_type: "Gasoline",
    transmission: "Manual",
    color: "Red",
    image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=600&q=80"
  },
  {
    make: "BMW",
    model: "3 Series",
    year: 2023,
    price: 55000,
    mileage: 8000,
    fuel_type: "Gasoline",
    transmission: "Automatic",
    color: "Black",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80"
  },
  {
    make: "Tesla",
    model: "Model 3",
    year: 2023,
    price: 48000,
    mileage: 3000,
    fuel_type: "Electric",
    transmission: "Automatic",
    color: "White",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80"
  },
  {
    make: "Mercedes-Benz",
    model: "C-Class",
    year: 2022,
    price: 62000,
    mileage: 14000,
    fuel_type: "Gasoline",
    transmission: "Automatic",
    color: "Silver",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80"
  }
];

export default function Imgcarousel() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + cars.length) % cars.length);
  const next = () => setCurrent((c) => (c + 1) % cars.length);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % cars.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const car = cars[current];

  return (
    <div style={{ position: "relative", width: "100%", height: "60vh", overflow: "hidden" }}>
      {/* Car Image */}
      <img
        src={car.image}
        alt={`${car.make} ${car.model}`}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transition: "opacity 0.6s ease"
        }}
      />
  
      {/* Car Info Overlay */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          background: "rgba(0,0,0,0.6)",
          color: "#fff",
          padding: "20px",
          borderRadius: "10px",
          textAlign: "center",
          maxWidth: "80%"
        }}
      >
        <h2>{car.make} {car.model} ({car.year})</h2>
        <p>
          Price: ${car.price} | Mileage: {car.mileage} miles<br />
          Fuel: {car.fuel_type} | Transmission: {car.transmission}<br />
          Color: {car.color}
        </p>
      </div>

      {/* Prev button */}
      <button
        onClick={prev}
        aria-label="Previous"
        style={{
          position: "absolute", top: "50%", left: 20,
          transform: "translateY(-50%)",
          background: "rgba(0,0,0,0.4)", border: "none",
          borderRadius: "50%", width: 48, height: 48,
          color: "#fff", fontSize: "1.5rem", cursor: "pointer",
        }}
      >
        ‹
      </button>

      {/* Next button */}
      <button
        onClick={next}
        aria-label="Next"
        style={{
          position: "absolute", top: "50%", right: 20,
          transform: "translateY(-50%)",
          background: "rgba(0,0,0,0.4)", border: "none",
          borderRadius: "50%", width: 48, height: 48,
          color: "#fff", fontSize: "1.5rem", cursor: "pointer",
        }}
      >
        ›
      </button>

      {/* Dots */}
      <div
        style={{
          position: "absolute", bottom: 10, width: "100%",
          display: "flex", justifyContent: "center", gap: 10,
        }}
      >
        {cars.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            style={{
              width: i === current ? 28 : 10, height: 10,
              borderRadius: 5, border: "none", padding: 0, cursor: "pointer",
              background: i === current ? "#fff" : "rgba(255,255,255,0.4)",
              transition: "all 0.3s ease",
            }}
          />
        ))}
        
      </div>
    
    </div>
  );
}
