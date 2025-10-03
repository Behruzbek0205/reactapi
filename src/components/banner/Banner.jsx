import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const api = 'https://dummyjson.com/carts'

const Banner = () => {
  const [data, setData] = useState([])

  useEffect(() => {
    axios.get(api).then((res) => setData(res.data.carts))
  }, [])

  return (
    <div>
      {data.map((cart, index) => (
        <div className="allcard w-[1520px] h-auto m-auto flex flex-wrap gap-12" key={index}>
          {cart.products.map((product, i) => (
            <div className="card w-[300px] h-[350px] border-1 rounded-2xl overflow-hidden" key={i}>
              <Link to="/">
                <img src={product.thumbnail} alt='' className="w-full h-[200px] object-cover"/>
              </Link>
              <h3>{product.title}</h3>
              <b>${product.price}</b>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default Banner
