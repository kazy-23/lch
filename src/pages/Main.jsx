import React from 'react'

function Main() {
  return (
    <div>
        <div className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
              <h2 className="text-base font-semibold leading-7 btn-primary">LCH</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight txt-primary sm:text-4xl">LATVIAN CODE HUB</p>
              <p className="mt-6 text-lg leading-8 text-gray-600">Programmēšanas pamācības un tehnoloģiju apspriešana latviešu valodā.</p>
            </div>

            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
              <img src='https://assets.entrepreneur.com/content/3x2/2000/1649279368-Ent-2022Python.jpeg' width='100%' height='auto' alt='' className='rounded-3xl'/>
            </div>

            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
              <dl className="grid max-w-xl grid-cols-1 gap-y-10 gap-x-8 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
                <div className="relative pl-16">
                  <dt className="text-base font-semibold leading-7 btn-secondary">
                    BLOGS
                  </dt>
                  <dd className="mt-2 text-base leading-7 text-gray-600">Par jaunāko tehnoloģijās gan Latvijā, gan pasaulē. Esi vienmēr informēts par jaunākajām tehnoloģiju izmaiņām.</dd>
                </div>

                <div className="relative pl-16">
                  <dt className="text-base font-semibold leading-7 btn-secondary">
                    MĀCIES
                  </dt>
                  <dd className="mt-2 text-base leading-7 text-gray-600">Grāmatas un video kursi, kas palīdzēs programmētāja karjerā.</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Main