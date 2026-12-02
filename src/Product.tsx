import axios from 'axios'
import { useEffect, useState } from 'react'

const Product = () => {
  const api='https://test-swagger-2ph6.onrender.com/catalogs'
  const [data,setdata]=useState([])

  async function getProduct() {
    try {
      const {data}=await axios.get(api)
      setdata(data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(()=>{
    getProduct()

    
  },[])
  return (
    <div>
      {
        data.map((el) => {
          return <div style={{border:'1px solid black',width:'200px'}} key={el.id}>
            <h1>{el.id}</h1>
            <h1>{el.slug}</h1>
            
            <h1>{el.name}</h1>
          </div>
        })
      }
    </div>
  )
}

export default Product
