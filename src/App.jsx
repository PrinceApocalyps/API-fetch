import { useState, useEffect } from 'react'
import './App.css'


function UserCard(props){
  let user = props.user
  return(
    <>
      <h1>{user.fullName}</h1>
    </>
  )
}
export default function App() {

  let [users, setUsers] = useState([])


  useEffect(()=>{
    console.log("PageLoaded")

    async function fetchUsers() {
      
      let response = await fetch("https://potterapi-fedeperin.vercel.app/en/characters")
      let json = await response.json()
      console.log(json)
      setUsers(json)
    }

    fetchUsers()
  },[])

  return (
    <div>
      {
        users.map((user)=><UserCard key={user.index} user={user}></UserCard>)
      }
      
    </div>
  )
}