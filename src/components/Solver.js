import { useState } from "react";
import React from "react";
const solveCode =(s, k)=>{
    if(!s || k===0) return 0;
    let left=0, maxi=0;
    const map = new Map();
    for(let i=0; i<s.length;i++){
        const char = s[i];
        map.set(char , (map.get(char) || 0)+1);

        while(map.size > k){
            const leftChar = s[left];
            map.set(leftChar , map.get(leftChar) -1);
            if(map.get(leftChar)===0) map.delete(leftChar);
            left++;
        }
        maxi= Math.max(maxi , i-left+1);
    }
    return maxi;

}
const Solver =()=>{
  const [inputstr, setInputstr]= useState("");
  const [k , setK]= useState("");
  const [ans, setAns]= useState(null);
  const handleSolve =()=>{
    const a= solveCode(inputstr, parseInt(k));
    setAns(a);
  }
  return(<>
  <div>
     <div className="container1">
        <p className="title">Longest Substring with K Distinct Characters</p>
        <p>find the length of the longest substring that contains at most k distinct characters</p>
        <p className="examples">
            Examples:
        </p>
        <div>
             <span className="box1" style={{padding: "8px" , border:"1px solid blue" ,borderRadius:"5px" , margin:"5px" , backgroundColor:"white"}}>Example 1 </span>
             <span style={{padding: "8px" , border:"1px solid blue" ,borderRadius:"5px" , margin:"5px" , backgroundColor:"white"}}>Example 2 </span>
             <span style={{padding: "8px" , border:"1px solid blue" ,borderRadius:"5px" , margin:"5px", backgroundColor:"white"}}>Example 3 </span>
        </div>
     </div>
     <label className="text-left">
        String (s)
        <input type="text" value={inputstr} onChange={(e)=> setInputstr(e.target.value)}/>
     </label>

     <br/>
      <label className="text-left">
        K (distinct characters)
        <input type="text" value={k} onChange={(e)=> setK(e.target.value)}/>
     </label>

     <br/>
     <button onClick={handleSolve}>Execute</button>

     {ans!= null && (
        <div className="container2">
            <p className="text-left">Output:</p>
            <h3>{ans}</h3>
        </div>
     )}
     </div>

</>
  )

}

export default Solver;