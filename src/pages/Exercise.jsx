import React, {useState, useRef} from 'react'
import Editor from '@monaco-editor/react'

function Exercise() {
    const [dark, setDark] = useState(false);
    const editorRef = useRef(null);

    function handleEditorDidMount(editor, monaco) {
        editorRef.current = editor; 
    }

    const run = ()=>{
        setTimeout(editorRef.current.getValue(), 1);
    }
    
    return (
        <>
            <div className="relative isolate overflow-hidden bg-white px-6 py-24 sm:py-32 lg:overflow-visible lg:px-0">
                <div className="mx-auto grid max-w-2xl grid-cols-1 gap-y-16 gap-x-8 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-y-10">
                    <div className="lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
                        <div className="lg:pr-4">
                            <div className="lg:max-w-lg">
                                <p className="text-base font-semibold leading-7 btn-primary">Kurss</p>
                                <h1 className="mt-2 text-3xl font-bold tracking-tight txt-primary sm:text-4xl">Nosaukums</h1>
                                <p className="mt-6 text-xl leading-8 btn-secondary">Uzdevuma apraksts</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <Editor 
                height="40vh"
                defaultLanguage="javascript"
                defaultValue="// some comment"
                theme={dark ? 'vs-dark' : 'light'}
                className='text-xl'
                onMount={handleEditorDidMount}
            />
            <div className='text-end flex justify-between'>
                <button className='bg-btn-primary hover:bg-green-300 text-white py-2 px-6 rounded md:ml-8 duration-500 mt-10' onClick={run}>Izpildīt</button>
                <button className={`${dark ? 'bg-btn-primary hover:bg-green-300' : 'bg-txt-primary hover:bg-blue-300'} text-white py-2 px-6 rounded md:ml-8 duration-500 mt-10`} onClick={()=>setDark(!dark)}>{dark ? 'Gaišais režīms' : 'Tumšais režīms'}</button>
            </div>
        </>
    );
}

export default Exercise