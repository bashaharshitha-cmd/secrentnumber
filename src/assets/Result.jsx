import React from 'react'

function Result({SecretNum,term}) {
    let result;

    if(term){
    if(SecretNum>term){
     result="lower number guessed"
    }else
        if(SecretNum<term){
     result="higher number guessed"
    }else
        if(SecretNum==term){
     result=" number guessed"
    }else{
        result="valid number"
    
    }
}
    
  return (
    <div>
        <h3>Guessed :  {result}</h3>
    </div>
  );
};

export default Result;