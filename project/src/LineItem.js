import React from 'react'

const LineItem = ({item , handleCheck , handleDelete}) => {
  return (
      <li className='item' key= {item.id}>
      <input type='checkbox' onChange={()=>handleCheck(item.id)} checked = {item.checked}
      />

      <label onDoubleClick={()=>handleCheck(item.id)} style={(item.checked ) ? {textDecoration:'line-through'} : null}>{item.item} </label>
      <button onClick={()=>handleDelete(item.id)} >🗑️</button>
    </li>
  )
}

export default LineItem
