import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Home() {

    const [data,setData]=useState([])
    useEffect(() => {
        const fetchData = async() => {
       try {
           const res = await axios("http://localhost:3000/users");
           console.log(res.data)
           setData(res.data)
       } catch (error) {
        
       }
   }
       fetchData() 
    }, [])
    
    console.log("data is here ",data)
  return (
      <>
          <table border={2} bgcolor='red' >
              <thead >
                  <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                </tr>
              </thead>

              <tbody>
                  
                  {
                      data.map((ele, id) => {
                          return (
                              <tr key={id}>
                                  <td>{ele.name}</td>
                                  <td>{ele.email}</td>
                                  <td>{ ele.phone}</td>
                              </tr>
                          )
                      })
                     }
                  
              </tbody>
      </table>
      
      </>
  )
}

export default Home