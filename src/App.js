import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import Dropdown from './components/Dropdown';
import Solver from './components/Solver';
function App() {

  const [problem , setProblem] = useState("");
  return (
    <>
      <div className='container'>
        <Dropdown problem={problem}  setProblem={setProblem}/>
        {problem === "longest-substr" && <Solver/>}
      </div>
    </>
  );
}

export default App;
