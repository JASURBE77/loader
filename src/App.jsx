// import React, { useState, useEffect } from "react";

// const App = () => {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);   // Loader holati
//   const [error, setError] = useState(null);       // Xatolik holati

//   const fetchData = async () => {
//     try {
//       setLoading(true);   // loader yoqiladi
//       setError(null);     // eski xatoni tozalaymiz

//       const res = await fetch("https://dummyjson.com/products");
//       if (!res.ok) { // HTTP error (masalan 404, 500)
//         throw new Error(`Server error: ${res.status}`);
//       }

//       const json = await res.json();
//       setData(json.products);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);  // loader o‘chadi
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   return (
//     <div className="p-6">
//       <h1 className="text-xl font-bold">Products</h1>

//       {loading && <p>⏳ Loading...</p>}     {/* loader */}
//       {error && <p className="text-red-500">❌ {error}</p>} {/* xato */}
      
//       {data && (
//         <ul className="list-disc pl-6">
//           {data.map((p) => (
//             <li key={p.id}>{p.title} — ${p.price}</li>
//           ))}
//         </ul>
//       )}

//       <button onClick={fetchData} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">
//         Reload
//       </button>
//     </div>
//   );
// };

// export default App;
import React, { useEffect, useState } from 'react'
import men from './assets/man.png'

const App = () => {
  const [data , setData] = useState([])
  const [loader , setLoader] = useState(true)
  const [eror , setEror] = useState(null)
  const fetchdata = async () => {
    try {
      setLoader(true)
      setEror(null)
      const user = await fetch('https://randomuser.me/api/')
      if(!user.ok) {
        throw new Error(`server xatolik ${user.status}`)
      }
      const user_json = await user.json()
      setData(user_json.results)
    } catch (error) {
      setEror(error.message)
    } finally {
      setLoader(false)
    }
  }
  useEffect(() => {
    fetchdata()
  },[])
  return (
    <div className='bg-white w-[669px] h-[537px] flex flex-col gap-[29px] justify-center items-center rounded-2xl'>
      {loader && <p>  <svg class="mr-3 size-5 animate-spin ..." viewBox="0 0 24 24">
  </svg>
  Processing…</p>}
  {eror && <p className="text-red-500">❌ {eror}</p> }
   {data.map((e,i) => (
     <div key={i}>
        <h1 className='text-center text-[40px] font-semibold'>{e.name.title} {e.name.first} {e.name.last}</h1>
   <center>
       <img className='w-[108px] rounded-full h-[108px]' src={e.picture.large} alt="" />
   </center>
      <p className='text-2xl text-center'>Érico Ferreira</p>
      <p className='text-2xl text-center'>{e.email}</p>
      <p className='text-2xl text-center'>{e.country} {e.city}</p>
     </div>
   ))}
      <button onClick={fetchdata}  className='bg-[#533FF0] w-[190px] h-[62px] rounded-xl text-white'>Next User</button>
    </div>
  )
}

export default App