import React, { useEffect, useState } from 'react'
import './Home.scss'
import { Link } from 'react-router-dom';
import AddUser from '../../component/Header/AddUser/AddUser';
import { useDispatch, useSelector } from 'react-redux';
import { setUsers, addUser, deleteUser, updateUser } from '../../features/users/usersSlice';
import { Card } from 'react-bootstrap';

const Home = () => {
    const dispatch = useDispatch();
  const users = useSelector((state) => state.users.users);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('asc'); 

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => dispatch(setUsers(data)))
      .catch(error => console.error('Error fetching users:', error));
  }, [dispatch]);


     const handleAddUser = (newUser) => {
    dispatch(addUser(newUser));
  };


  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSortToggle = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  };


    const handleDelete = (id) => {
    dispatch(deleteUser(id));
  };

  const handleUpdate = (id) => {
    const updatedName = prompt("Enter new name:");
    if (updatedName) {
      dispatch(updateUser({ id, updatedUser: { name: updatedName } }));
    }
  };


  const filteredUsers = users
    .filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const nameA = a.name.toLowerCase();
      const nameB = b.name.toLowerCase();
      if (sortOrder === 'asc') return nameA.localeCompare(nameB);
      else return nameB.localeCompare(nameA);
    });

    console.log(users)

  return (
    <div className='Home'>

      <div className="searchAndSort">
        <input
        type="text"
        placeholder="Search by name or email"
        value={searchTerm}
        onChange={handleSearch}
        className="search-input"
      />

      <button onClick={handleSortToggle} className="sort-button">
        Sort by Name ({sortOrder === 'asc' ? 'A-Z' : 'Z-A'})
      </button>
      </div>

    <ul>
        {filteredUsers.map(user => (
          <li key={user.id}>
            <Link to={`/${user.id}`}>
            <Card style={{ width: '18rem' }}>
      <Card.Body>
        <Card.Title>{user.name}</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Card onClick={() => handleUpdate(user.id)}>Edit</Card>
        <Card onClick={() => handleDelete(user.id)}>Delete</Card>
      </Card.Body>
    </Card>
    </Link>
          </li>
        ))}
      </ul>



        <AddUser onAddUser={handleAddUser} />
    </div>
  )
}

export default Home