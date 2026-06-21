import React, {useState} from 'react'
import {auth, db} from '../firebase'
import { useAuthState } from 'react-firebase-hooks/auth';
import { v4 as uuid } from "uuid";
import { getDoc, doc, query, orderBy, limit, collection, getDocs, setDoc, Timestamp } from 'firebase/firestore';

function Admin() {
    const [user] = useAuthState(auth);
    const [admin, setAdmin] = useState(false);
    const [section, setSection] = useState(0);

    const getAdmin = async ()=>{
        if(user != null){
            const docSnap = await getDoc(doc(db, 'users', user.email));
            try{
                setAdmin(docSnap.data().admin);
            }
            catch (e){}
        }
    }
    
    getAdmin();

  return (
    <>
        {user ? (
            <>
                {admin ? (
                    <div className="min-h-full">
                    <nav className="bg-gray-800">
                      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 btn-primary font-bold text-2xl">
                              LCH admin
                            </div>
                            <div className="hidden md:block">
                              <div className="ml-10 flex items-baseline space-x-4">
                                <button onClick={()=>setSection(0)} className="bg-gray-900 text-white rounded-md px-3 py-2 text-sm font-medium">Dashboard</button>
                  
                                <button onClick={()=>setSection(1)} className="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-3 py-2 text-sm font-medium">Visi raksti</button>
                  
                                <button onClick={()=>setSection(2)} className="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-3 py-2 text-sm font-medium">Jauns raksts</button>
                              </div>
                            </div>
                          </div>          
                        </div>
                      </div>
                  
                      <div className="md:hidden" id="mobile-menu">
                        <div className="space-y-1 px-2 pt-2 pb-3 sm:px-3">
                          <button onClick={()=>setSection(0)} className="bg-gray-900 text-white block rounded-md px-3 py-2 text-base font-medium" aria-current="page">Dashboard</button>
                  
                          <button onClick={()=>setSection(1)} className="text-gray-300 hover:bg-gray-700 hover:text-white block rounded-md px-3 py-2 text-base font-medium">Visi raksti</button>
                  
                          <button onClick={()=>setSection(2)} className="text-gray-300 hover:bg-gray-700 hover:text-white block rounded-md px-3 py-2 text-base font-medium">Jauns raksts</button>
                        </div>
                        
                      </div>
                    </nav>
                  
                    <header className="bg-white shadow">
                      <div className="mx-auto max-w-7xl py-6 px-4 sm:px-6 lg:px-8">
                        {section===0 && (
                            <>
                                <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
                                <p>Sveicināts cienījamais admin, {user.displayName}!</p>
                            </>
                        )}
                        {section===1 && (
                            <AllBlogs />
                        )}
                        {section===2 && (
                            <NewBlogs setSection={setSection} />
                        )}
                      </div>
                    </header>
                  </div>
                ):(
                    <div className="bg-white py-24 sm:py-32">
                        <div className="mx-auto max-w-7xl px-6 lg:px-8">
                            <div className="mx-auto max-w-2xl lg:text-center">
                            <h2 className="text-base font-semibold leading-7 btn-primary">LCH</h2>
                            <p className="mt-2 text-3xl font-bold tracking-tight txt-primary sm:text-4xl">Tev nav pieejas...</p>
                            <p className="mt-6 text-lg leading-8 text-gray-600">Atgriezies uz sākuma lapu!</p>
                            </div>
                        </div>
                    </div>
                )}
            </>
        ):(
            <div className="bg-white py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 btn-primary">LCH</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight txt-primary sm:text-4xl">Neesi pieslēdzies!</p>
                    <p className="mt-6 text-lg leading-8 text-gray-600">Pieslēdzies, lai piekļūtu šai lapai...</p>
                    </div>
                </div>
            </div>
        )}
    </>
  )
}

function AllBlogs(){
    const [messages, setMessages] = useState();
    const [loading, setLoading] = useState(true);
    
    const getPosts = async()=>{
        const q = query(collection(db, 'posts'), orderBy('date', 'desc'), limit(25));
    
        const querySnapshot = await getDocs(q);
        const msgs = [];
        querySnapshot.forEach((doc)=>{
          msgs.push(doc.data());
        })
        setMessages(msgs);
        setLoading(false);
    }

    getPosts();
    
    return(
        <>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Visi raksti</h1>
            <div className="relative overflow-x-auto mt-10">
                <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Nosaukums
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Īsais
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Datums
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {messages?.map((msg)=>(
                            <tr className="bg-white border-b" key={msg.title}>
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                    {msg.title}
                                </th>
                                <td className="px-6 py-4">
                                    {msg.short}
                                </td>
                                <td className="px-6 py-4">
                                {`${msg.date.toDate().getHours()}:${msg.date.toDate().getMinutes()} ${msg.date.toDate().getDate()}.${msg.date.toDate().getMonth()+1}.${msg.date.toDate().getFullYear()}`}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {loading && <div>Loading...</div>}
            </div>
        </>
    );
}

function NewBlogs({setSection}){
    const handlesubmit = async(e)=>{
        e.preventDefault();

        const title = e.target[0].value;
        const img = e.target[1].value;
        const short = e.target[2].value;
        const full = e.target[3].value;

        await setDoc(doc(db, 'posts', uuid()), {
            title:title,
            img:img,
            short:short,
            full:full.split('~'),
            date:Timestamp.now(),
        })

        setSection(0);
    }
    
    return(
        <>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Jauns raksts</h1>
            <p>Jauns raksts</p>
            <form action="#" method="POST" className="mx-auto mt-16 max-w-xl sm:mt-20" onSubmit={handlesubmit}>
                <div className="grid grid-cols-1 gap-y-6 gap-x-8 sm:grid-cols-2" id='holder'>
                    <div className="sm:col-span-2">
                        <label htmlFor="title" className="block text-sm font-semibold leading-6 btn-secondary">Nosaukums</label>
                        <div className="mt-2.5">
                        <input type="text" name="title" id="title" autoComplete="organization" className="block w-full rounded-md border-0 py-2 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:outline-green-700 sm:text-sm sm:leading-6" />
                        </div>
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="img" className="block text-sm font-semibold leading-6 btn-secondary">Bilde (links)</label>
                        <div className="mt-2.5">
                        <input type="text" name="img" id="img" autoComplete="email" className="block w-full rounded-md border-0 py-2 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:outline-green-700 sm:text-sm sm:leading-6" />
                        </div>
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="short" className="block text-sm font-semibold leading-6 btn-secondary">Short</label>
                        <div className="mt-2.5">
                        <input type="text" name="short" id="short" autoComplete="email" className="block w-full rounded-md border-0 py-2 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:outline-green-700 sm:text-sm sm:leading-6" />
                        </div>
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="message" className="block text-sm font-semibold leading-6 btn-secondary">Teksts ("~" - rindkopas sākums)</label>
                        <div className="mt-2.5">
                        <textarea name="message" id="message" rows="4" className="block w-full rounded-md border-0 py-2 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:outline-green-700 sm:text-sm sm:leading-6"></textarea>
                        </div>
                    </div>
                </div>
                <div className="mt-10">
                    <button type="submit" className="block w-full rounded-md bg-btn-primary px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-green-300 duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700">Publicēt</button>
                </div>
            </form>
        </>
    );
}

export default Admin