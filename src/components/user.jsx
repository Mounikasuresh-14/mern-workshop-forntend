import { useState } from "react";

function Users() {
    const [Users,setUser] = useState(0);
    return (
 <>
    <h1>hello world</h1>

      <p className="text-6xl">{count}</p>
      <button
        onClick={() => { setcount (count+1)}}
        className="px-2 py-1 bg-slate-400 rounded-lg">
        Increment count
      </button>

      <button
        onClick={() => { setcount (count-1)}}
        className="px-2 py-1 bg-slate-400 rounded-lg">
        decrement count
      </button>
     </> 
   )
}

export default Users; 