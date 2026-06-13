import React, { useState } from "react";
import axios from "axios";

function Form() {
  const [filters, setFilters] = useState({
    price: "",
    mileage: "",
    year: "",
    fuel_type: "",
    transmission: ""
  });
  const [results, setResults] = useState([]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFilters({ ...filters, [id]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("https://cardekho-backend-hwrs.onrender.com/search", filters);
      setResults(response.data);
    } catch (error) {
      console.error("Error fetching cars:", error);
    }
  };

  return (
    <div className="container py-5">
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white text-center">
          <h4>Find Your Car</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit} className="row g-3">
            {/* Price */}
            <div className="col-md-6">
              <label htmlFor="price" className="form-label">Max Price ($)</label>
              <input
                type="number"
                id="price"
                className="form-control"
                value={filters.price}
                onChange={handleChange}
                placeholder="Enter max price"
              />
            </div>

            {/* Mileage */}
            <div className="col-md-6">
              <label htmlFor="mileage" className="form-label">Max Mileage</label>
              <input
                type="number"
                id="mileage"
                className="form-control"
                value={filters.mileage}
                onChange={handleChange}
                placeholder="Enter max mileage"
              />
            </div>

            {/* Year */}
            <div className="col-md-6">
              <label htmlFor="year" className="form-label">Year</label>
              <select id="year" className="form-select" value={filters.year} onChange={handleChange}>
                <option value="">Choose year</option>
                <option>2022</option>
                <option>2023</option>
              </select>
            </div>

            {/* Fuel Type */}
            <div className="col-md-6">
              <label htmlFor="fuel_type" className="form-label">Fuel Type</label>
              <select id="fuel_type" className="form-select" value={filters.fuel_type} onChange={handleChange}>
                <option value="">Choose fuel type</option>
                <option>Gasoline</option>
                <option>Diesel</option>
                <option>Hybrid</option>
                <option>Electric</option>
              </select>
            </div>

            {/* Transmission */}
            <div className="col-md-6">
              <label htmlFor="transmission" className="form-label">Transmission</label>
              <select id="transmission" className="form-select" value={filters.transmission} onChange={handleChange}>
                <option value="">Choose transmission</option>
                <option>Automatic</option>
                <option>Manual</option>
              </select>
            </div>

            {/* Submit */}
            <div className="col-12 text-center">
              <button type="submit" className="btn btn-primary px-4">Search Car</button>
            </div>
          </form>
        </div>
      </div>

      {/* Results */}
      <div className="row mt-4">
        {results.map((car, index) => (
          <div className="col-md-4 mb-3" key={index}>
            <div className="card shadow-sm h-100">
              <img src={car.image} className="card-img-top" alt={`${car.make} ${car.model}`} />
              <div className="card-body">
                <h5 className="card-title">{car.make} {car.model} ({car.year})</h5>
                <p className="card-text">
                  Price: ${car.price}<br />
                  Mileage: {car.mileage} miles<br />
                  Fuel: {car.fuel_type} | Transmission: {car.transmission}<br />
                  Score: {car.score}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Form;
