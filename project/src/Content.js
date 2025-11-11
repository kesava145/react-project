import React from 'react'
import ListItem from './ListItem'


const Content = ({items,handleCheck,handleDelete}) => {

return(
  <main>

  {(items.length) ? (
    <ListItem
      items = {items}
      handleCheck = {handleCheck}
      handleDelete = {handleDelete}
    />
  ) :( <p> your list is empty</p>)
  }
  </main>
)

}

export default Content
