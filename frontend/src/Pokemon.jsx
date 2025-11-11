import React from 'react'

const Pokemon = () => {
    const num = Math.floor(Math.random()* 155)
    const url = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${num}.png`
  return (
    <div>
      <h1> Pokemon Image # {num}</h1>
      <img src={url} alt="" />
    </div>
  )
}

export default Pokemon
