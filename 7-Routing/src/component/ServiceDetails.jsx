import React from 'react'

import { useParams } from 'react-router-dom'

const ServiceDetails = () => {
    let service=useParams();
  return (
    <div>
        <h1>{service.service}</h1>
    </div>
  )
}

export default ServiceDetails