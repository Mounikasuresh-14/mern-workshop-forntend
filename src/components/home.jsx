import { useState } from "react"


function Home(){
  const [count, setcount]=useState(0)

  return (
    <>
    <h1>hello world</h1>
    <div>
      <p className="text-6xl">{count}</p>
      <button
        onClick={() => { setcount (count+1)}}
        className="px-2 py-1 bg-slate-400 rounded-lg">
        Increment count
      </button>
    </div>
    </>
  )

}
export default home