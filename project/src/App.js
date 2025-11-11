import Header from './Header';
import Content from './Content';
import Footer from './Footer';
import { useState } from 'react';
import AddItem from './AddItem';
import SearchItems from './SearchItems';

const App = () => {
  
  const [items, setItems] = useState(
    JSON.parse(localStorage.getItem("todo_list")) || []
  );

  const [newItem, setNewItem] = useState('');
  const [search, setSearch] = useState('');


  const addItem = (item) => {
    const id = items.length ? items[items.length - 1].id + 1 : 1;
    const addNewItem = { id, checked: false, item };
    const listItems = [...items, addNewItem];
    setItems(listItems);
    localStorage.setItem("todo_list", JSON.stringify(listItems));
  };


  const handleCheck = (id) => {
    const itemList = items.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    setItems(itemList);
    localStorage.setItem("todo_list", JSON.stringify(itemList));
  };

 
  const handleDelete = (id) => {
    const itemDelete = items.filter((item) => item.id !== id);
    setItems(itemDelete);
    localStorage.setItem("todo_list", JSON.stringify(itemDelete));
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    addItem(newItem);
    setNewItem('');
  };

  return (
    <div>
      <Header title="Kesavan" />
      <AddItem
        newItem={newItem}
        setNewItem={setNewItem}
        handleSubmit={handleSubmit}
      />
      <SearchItems
        search={search}
        setSearch={setSearch}
      />
      <Content
        items={items.filter((item) =>
          item.item.toLowerCase().includes(search.toLowerCase())
        )}
        handleCheck={handleCheck}
        handleDelete={handleDelete}
      />
      <Footer length={items?.length || 0} />
    </div>
  );
};

export default App;
