import React from 'react'

const Card = (props) => {
  return (
    <div>
      <h1>Name:{props.Name}</h1>
      <img src={props.url} alt="" />
      <p>Phone No:{props.Phoneno}</p>
      <p>Email :{props.Emailid}</p>
    </div>
  )
}

export default Card
