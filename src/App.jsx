import { useState, useEffect } from 'react'
import './App.css'

function UserCard(props){
  let user = props.user
  return(
    <>
      <h3>{user.fullName}</h3>
      <p>Birthday: {user.birthdate}</p>
      <p>House: {user.hogwartsHouse}</p>
      <img src={user.image} alt="" />
    </>
  )
}

function FilterButton(props){
  return(
    <button onClick={()=>{
      props.setFilter(props.filter)
    }}>{props.filter}</button>
  )
}

export default function App() {
  let [users, setUsers] = useState([])
  let [loading, setLoading] = useState(true)
  let [filter, setFilter] = useState(null)

  useEffect(()=>{
    console.log("PageLoaded")
    async function fetchUsers() {
      let response = await fetch("https://potterapi-fedeperin.vercel.app/en/characters")
      let json = await response.json()
      console.log(json)
      setUsers(json)
      setLoading(false)
    }
    fetchUsers()
  },[])

  let filtered = filter ? users.filter(usr => usr.hogwartsHouse === filter) : users 
  let data = filtered.map((user)=><UserCard key={user.index} user={user}></UserCard>)

  return (
    <div>
      <h1>Harry Potter Character info</h1>
      <FilterButton filter="Gryffindor" setFilter={setFilter}></FilterButton>
      <FilterButton filter="Ravenclaw" setFilter={setFilter}></FilterButton>
      <FilterButton filter="Hufflepuff" setFilter={setFilter}></FilterButton>
      <FilterButton filter="Slytherin" setFilter={setFilter}></FilterButton>
      <button onClick={() => setFilter(null)}>All</button>
      {loading?<p>Loading</p>:data}
    </div>
  )
}