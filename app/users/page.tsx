"use client"

import { useEffect, useState } from "react"

export default function UserPage() {

    const [user, setUser] = useState([])


    useEffect(() => {
        async function fetchData() {
            const res = await fetch('http://localhost:3000/api/users')
            const data = await res.json()
            setUser(data.users)
        }

        fetchData() 
    }, [])
    
    console.log("Users:", user);
    

    return (
        <div>
            <h1>Users List: </h1>
            <ul>
                {user.map(u => (
                    <li key={u._id}>{u.name}| {u.company} | {u.age}</li>
                ))}
            </ul>

        </div>
    );
}