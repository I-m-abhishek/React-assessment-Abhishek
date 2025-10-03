import React from "react";
const Dropdown=( {problem, setProblem} ) =>{
      return(
       <label>Select Problem
        <br/>
       <select value={problem} onChange={(e)=> setProblem(e.target.value)}>
        <option>Select Problem</option>
        <option value="longest-substr">1. Longest Substring with K Distinct Characters</option>
       </select>
       </label>
         

      )
};

export default Dropdown;