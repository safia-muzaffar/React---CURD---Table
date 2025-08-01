import axios from 'axios'
import React, { useEffect, useState } from 'react'
import BasicTable from '../Components/Table'






const Home = () => {

let [userData, setUserdata]=useState([])
useEffect(()=>{
  axios.get("http://localhost:3000/users")
  .then((res)=>{
  setUserdata
   (res.data);
    

  })
  .catch((err)=>{
  console.log(err);
})

  
},[])
   
  return (
    <div>
      <BasicTable userdata={userData}/>
    </div>
  )
}

export default Home
