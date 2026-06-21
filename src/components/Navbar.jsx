import React, {useState} from 'react'
import {signInWithPopup, signOut} from 'firebase/auth';
import {auth, provider} from '../firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

function Navbar(props) {
  let Links=[
    {name:'SĀKUMS',link:'/'},
    {name:'BLOGS',link:'/blogs'},
    {name:'MĀCIES',link:'/macies'},
    {name:'KONTAKTI',link:'/kontakti'},
  ];
  const [open, setOpen] = useState(false);
  const login = ()=>{
    signInWithPopup(auth, provider);
  }
  const logout = ()=>{
    signOut(auth);
  }
  const [user] = useAuthState(auth);
  
  return (
    <>
      <div className='shadow-md w-full fixed top-0 left-0 z-50'>
        <div className='md:flex items-center justify-between bg-white py-4 md:px-10 px-7'>
          <div className='font-bold text-2xl cursor-pointer flex items-center text-gray-800 btn-secondary'>
            <span className='text-3xl mr-5 btn-primary'>LCH</span>
            LATVIAN CODE HUB
          </div>
          <div onClick={()=>setOpen(!open)} className='text-3xl absolute right-8 top-6 cursor-pointer md:hidden'>
            {open ? 'Aizvērt' : 'Atvērt'}
          </div>
          <ul className={`md:flex md:items-center md:pb-0 pb-12 absolute md:static bg-white 
          md:z-auto z-[-1] left-0 w-full md:w-auto md:pl-0 pl-9 transition-all duration-500 
          ease-in ${open ? 'top-20 opacity-100' : 'top-[-490px] opacity-0'} md:opacity-100 opacity-0`}>
            {
              Links.map((link)=>(
                <li key={link.name} className='md:ml-8 text-xl md:my-0 my-7'>
                  <a href={link.link} className='text-gray-800  hover:text-gray-400 duration-500'>{link.name}</a>
                </li>
              ))
            }
            {user ? (
              <button onClick={logout} className='bg-btn-secondary text-white py-2 px-6 rounded md:ml-8 hover:bg-blue-400 duration-500'>
                Iziet
              </button>
            ):(
              <button onClick={login} className='bg-btn-primary text-white py-2 px-6 rounded md:ml-8 hover:bg-green-300 duration-500'>
                Ienākt
              </button>
            )}
          </ul>
        </div>
      </div>
      <div className='container mt-24 mx-auto p-5'>
        {props.children}
      </div>
    </>
  )
}

export default Navbar