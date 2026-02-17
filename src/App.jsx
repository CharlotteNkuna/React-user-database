import { useEffect, useState } from 'react'
import './App.css'
import { API } from '../api'


function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  //
  const fetchUsers= async()=>{
    res = await API.get('/users');
    setUsers(res.data)
  };

  //add method
  const addUser= async()=>{
    res = await API.post('/user',{name}); //post method always goes with get object{name}
    setName("");

    fetchUsers();
  };

  useEffect(()=>{
    fetchUsers()
  
  }, []);

  return (
    <>
      <h1>Users app</h1>
      <input value={name}
      onChange={(e)=> //for updating
        setName(e.target.value)} //making sure tht whatever you type its not empty and will send to DB
        placeholder='Kindly enter your name'>
      </input>
      <button onClick={addUser}>Add User</button>
      <ul>
        {users.map((u)=>{
          <li key={u.id}>
            {u.name}

          </li>
        })}
      </ul>
    </>
  )
}

export default App
