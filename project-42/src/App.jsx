import React, { useEffect, useState } from 'react';
import './App.css';

const App = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('https://randomuser.me/api?results=50');
      const data = await res.json();
      setUsers(data.results);
    };

    fetchData();
  }, []);

  const filteredUsers = users.filter(user =>
    `${user.name.first} ${user.name.last} ${user.location.city} ${user.location.country}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <header className="header">
        <h4 className="title">Live User Filter</h4>
        <small className="subtitle">Search by name and/or location</small>
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      <ul className="user-list">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user, index) => (
            <li key={index}>
              <img src={user.picture.large} alt={user.name.first} />
              <div className="user-info">
                <h4>{user.name.first} {user.name.last}</h4>
                <p>{user.location.city}, {user.location.country}</p>
              </div>
            </li>
          ))
        ) : (
          <li><h3>No users found.</h3></li>
        )}
      </ul>
    </div>
  );
};

export default App;
