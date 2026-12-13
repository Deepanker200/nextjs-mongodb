"use client"

import { useEffect, useState } from "react"

export default function Home() {
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [company, setCompany] = useState("")
  const [users, setUsers] = useState([])
  const [editId, setEditId] = useState(null)

  const fetchUsers = async () => {
    const res = await fetch("api/usersmsh", {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    })

    const data = await res.json()
    // console.log(data);
    setUsers(data.data)
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    //Update User
    if (editId) {
      await fetch(`api/usersmsh/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, age, company })
      })
      alert("User updated successfully")
      setEditId(null)

      fetchUsers()

    } else {
      //Add user
      const res = await fetch("api/usersmsh", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, age, company })
      })

      const data = await res.json()
      console.log(data);

      alert(data.message)

      setName("")
      setAge("")
      setCompany("")

      fetchUsers()
    }
  }


  //Edit User
  const handleEdit = (user) => {
    setEditId(user._id)
    setName(user.name)
    setAge(user.age)
    setCompany(user.company)
  }

  //Deleting User
  const handleDelete = async (id) => {
    const res = await fetch(`api/usersmsh/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      }
    })

    const data = await res.json()
    alert(data.message)
    fetchUsers()
  }


  useEffect(() => {
    fetchUsers()
  }, [])



  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", flexDirection: "column" }}>
      <div>
        <div style={{ backgroundColor: "beige", padding: "20px", borderRadius: "8px", flexDirection: "column", display: "flex", alignItems: "center" }}>
          <h1 style={{ textAlign: "center", fontWeight: 600 }}>{editId ? "Edit User" : "Add User"}</h1>
          <br></br>
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter Name" style={{ border: "1px solid", borderRadius: "4px" }}
              value={name} onChange={(e) => setName(e.target.value)}
            />
            <br></br>
            <br></br>
            <input type="number" placeholder="Enter Age" style={{ border: "1px solid", borderRadius: "4px" }}
              value={age} onChange={(e) => setAge(e.target.value)}
            />

            <br></br>
            <br></br>
            <input type="text" placeholder="Enter Company" style={{ border: "1px solid", borderRadius: "4px" }}
              value={company} onChange={(e) => setCompany(e.target.value)}
            />
            <br></br>
            <br></br>
            <button type="submit" style={{
              borderRadius: "4px", backgroundColor: "green",
              padding: "4px 10px",
              color: "white", cursor: "pointer"
            }}>{editId ? "Update" : "Add"}</button>
          </form>
        </div>
        <hr></hr>

        <h2 style={{ fontWeight: 600, textAlign: "center" }}>Users Details</h2>
        <ul>
          {users.map((user) => (
            <li key={user._id} style={{ margin: 10 }}>
              <strong>{user.name}</strong> - {user.age} years old - {user.company}
              <button
                style={{ background: "orange", color: "white", borderRadius: "4px", padding: "4px 10px", marginLeft: "10px", cursor: "pointer" }}
                onClick={() => handleEdit(user)}>Edit User</button>
              <button
                style={{ background: "red", color: "white", borderRadius: "4px", padding: "4px 10px", marginLeft: "10px", cursor: "pointer" }}
                onClick={() => handleDelete(user._id)}>Delete User</button>

            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}