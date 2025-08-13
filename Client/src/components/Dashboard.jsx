import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
const dashboard = () => {
     const [data, setData] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios.get("http://localhost:3000/api/auth/protected", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setData(res.data.message))
    .catch(() => setData("Unauthorized access, please login again."));
  }, []);
  
  return <h1>{data}</h1>
}

export default dashboard
