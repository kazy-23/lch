import React from 'react'
import { setDoc, doc, Timestamp } from 'firebase/firestore';
import { v4 as uuid } from "uuid";
import { db } from '../firebase';
import { useNavigate } from 'react-router-dom';

function Contacts() {
  const navigate = useNavigate();

  const handlesubmit = async(e)=>{
    e.preventDefault();
    const name = e.target[0].value;
    const email = e.target[1].value;
    const message = e.target[2].value;

    await setDoc(doc(db, 'messages', uuid()), {
      name:name,
      email:email,
      message:message,
      date:Timestamp.now(),
    })

    navigate('/');
  }
  
  return (
    <>
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight txt-primary sm:text-4xl">Sazinies ar mums</h2>
        <p className="mt-2 text-lg leading-8 text-gray-600">Jebkurš jautājums. Mēs atbildēsim.</p>
      </div>
      <form action="#" method="POST" className="mx-auto mt-16 max-w-xl sm:mt-20" onSubmit={handlesubmit}>
        <div className="grid grid-cols-1 gap-y-6 gap-x-8 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="name" className="block text-sm font-semibold leading-6 btn-secondary">Vārds</label>
            <div className="mt-2.5">
              <input type="text" name="name" id="name" autoComplete="organization" className="block w-full rounded-md border-0 py-2 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:outline-green-700 sm:text-sm sm:leading-6" />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="email" className="block text-sm font-semibold leading-6 btn-secondary">E-pasts</label>
            <div className="mt-2.5">
              <input type="email" name="email" id="email" autoComplete="email" className="block w-full rounded-md border-0 py-2 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:outline-green-700 sm:text-sm sm:leading-6" />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className="block text-sm font-semibold leading-6 btn-secondary">Teksts</label>
            <div className="mt-2.5">
              <textarea name="message" id="message" rows="4" className="block w-full rounded-md border-0 py-2 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:outline-green-700 sm:text-sm sm:leading-6"></textarea>
            </div>
          </div>
        </div>
        <div className="mt-10">
          <button type="submit" className="block w-full rounded-md bg-btn-primary px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-green-300 duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700">Sūtīt</button>
        </div>
      </form>
    </>
  )
}

export default Contacts