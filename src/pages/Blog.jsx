import React, {useState} from 'react'
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

function Blog() {
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState();
  
  const getPosts = async()=>{
    const q = query(collection(db, 'posts'), orderBy('date', 'desc'), limit(25));

    const querySnapshot = await getDocs(q);
    const msgs = [];
    querySnapshot.forEach((doc)=>{
      msgs.push(doc);
    })
    setMessages(msgs);
    setLoading(false);
  }

  getPosts();
  
  return (
    <>
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl txt-primary">BLOGS</h2>
            <p className="mt-2 text-lg leading-8 text-gray-600">Par jaunāko tehnoloģijās gan Latvijā, gan pasaulē. Esi vienmēr informēts par jaunākajām tehnoloģiju izmaiņām.</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-y-16 gap-x-8 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {loading && <div>Ielādē...</div>}
          {messages?.map((msg)=>(
            <article className="flex max-w-xl flex-col items-start" key={msg.id}>
              <div className="flex items-center gap-x-4 text-xs">
                <time dateTime="2020-03-16" className="text-gray-500">{`${msg.data().date.toDate().getHours()}:${msg.data().date.toDate().getMinutes()} ${msg.data().date.toDate().getDate()}.${msg.data().date.toDate().getMonth()+1}.${msg.data().date.toDate().getFullYear()}`}</time>
              </div>
              <div className="group relative">
                <h3 className="mt-3 text-lg font-semibold leading-6 btn-secondary group-hover:text-gray-600">
                  <a href={`/posts/${msg.id}`}>
                    <span className="absolute inset-0"></span>
                    {msg.data().title}
                  </a>
                </h3>
                <p className="mt-5 text-sm leading-6 text-gray-600 line-clamp-3">{msg.data().short}</p>
              </div>
            </article>
          ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Blog