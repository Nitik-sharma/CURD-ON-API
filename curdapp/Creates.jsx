import axios from 'axios'
import React, { useState } from 'react'

function Creates() {
    const [data, setData] = useState({
        name: "",
        email: "",
        tel:""
    })
    const handleSubmmit = async(e) => {
        e.preventDefault()
        console.log("Hello")
        const res = await axios.post("http://localhost:3000/users", data);
        console.log("data successfuly added")

    }

    const handleChange = (e) => {
        const {name, value} = e.target
        setData({...data,[name]:value})
        
    }
  return (
    <>
      <form action="" onSubmit={handleSubmmit}>
        <input
          type="text"
          placeholder="name"
          name="name"
          onChange={handleChange}
        />
        <input
          type="email"
          placeholder="email"
          name="email"
          onChange={handleChange}
        />
        <input
          type="tel"
          placeholder="phone no"
          name="tel"
          onChange={handleChange}
        />
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default Creates