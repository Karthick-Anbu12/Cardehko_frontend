import React, { useEffect, useState } from 'react'
import Imgcarousel from './Imgcarousel'
import Carcard from './Carcard'
import axios from 'axios'
import { Link } from 'react-router-dom'
function Home() {
  const [cars, setcars] = useState([])
  const getdata = async () => {
    const car = await axios.get("https://cardekho-backend-hwrs.onrender.com/carinformation")
    setcars(car.data)
  }
  useEffect(() => {
    getdata()
  }, [])
  return (
    <div>
      <Imgcarousel />
      <Link  to="form"className='btn btn-success w-100'>Let's find your dream car</Link>
      <div className='flex row w-100 justify-content-around' >
        {
          cars.map((car) => <Carcard car={car} />)
        }
      </div>
    </div>
  )
}

export default Home