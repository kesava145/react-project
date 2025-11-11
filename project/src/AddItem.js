import React from 'react';

const AddItem = ({ newItem, handleSubmit, setNewItem }) => {
  return (
    <form className="addForm" onSubmit={handleSubmit}>
      <label htmlFor="addItem">Add Item</label>
      <input
        autoFocus
        id="addItem"
        type="text"
        placeholder="Add Item"
        required
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
      />
      <button type="submit" aria-label="addItem">
        ➕
      </button>
    </form>
  );
};

export default AddItem;
