import React,{useState} from 'react'
import './Secret.css'
import Result from './Result';
const SecretNum = Math.floor(Math.random() * 10) + 1;


function Secret() {

    const[term,setTerm]=useState();
    const handleChange=(e)=>{
        setTerm(e.target.value)
    }
  return (
    <div className="container">
      <div className="head">
        <label htmlFor='term'>
          Guess the number 1 to 10 (answer:{SecretNum})
        </label>
        <input id="term"
        type='text'
        name='text'
        onChange={handleChange}/>



      </div>
      <Result SecretNum={SecretNum} term={term}/>

    </div>
  );
};

export default Secret;