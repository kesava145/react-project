import React, { useState } from "react";

const Search = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);

  const fetchUsers = () => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setFilteredUsers(data);
      })
      .catch((err) => console.error("Error fetching users:", err));
  };

  const handleSearch = (value) => {
    setSearch(value);
    const results = users.filter((user) =>
      user.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredUsers(results);
  };

  return (
    <div style={{ maxWidth: "500px", margin: "20px auto", fontFamily: "Arial" }}>
      <h2>User Search</h2>
      <input
        type="text"
        placeholder="Search by name"
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
      />

      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredUsers.map((user) => (
          <li
            key={user.id}
            style={{
              padding: "10px",
              border: "1px solid #f2f2f2",
              borderRadius: "8px",
              marginBottom: "8px",
            }}
          >
            <strong>{user.name}</strong> <br />
            <span>{user.email}</span>
          </li>
        ))}
      </ul>

      {filteredUsers.length === 0 && users.length > 0 && <p>No users found.</p>}
    </div>
  );
};

export default Search;
