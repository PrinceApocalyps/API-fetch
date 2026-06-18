import { useState, useEffect } from 'react'
import './App.css'


function UserCard(props){
  let user = props.user
  return(
    <>
      <h1>{user.fullName}</h1>
      <p>Birthday: {user.birthdate}</p>
      <p>House: {user.hogwartsHouse}</p>
      <img src={user.image} alt="" />
    </>
  )
}
export default function App() {

  let [users, setUsers] = useState([])
  let [loading, setLoading] = useState(true)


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

  let data = users.map((user)=><UserCard key={user.index} user={user}></UserCard>)

  return (
    <div>
      {loading?<p>Loading</p>:data}
    </div>
  )
}