import './App.css';
import { useCallback, useMemo, useState } from 'react';
import Sum from './sum';
function App() {
  const [count, setCount]=useState(0)
 const[number,setNumber]=useState(1000);

// const prime =useMemo(()=>
// {
//   let total=0;
//   if(number>1)
//     total++;
//   for(let i =3;1<=number;i++)
//   {
//     total++;
//   for(let j =2;j<i;j++)
//   {
//     if(i%j==0)
//     {
//       total--;
//       break;
//     }
//   }

//  return total;
// }
// },[number])

const prime = useMemo(() => {
  let total = 0;

  for (let i = 2; i <= number; i++) {
    let isPrime = true;

    for (let j = 2; j <= Math.sqrt(i); j++) {
      if (i % j === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) total++;
  }

  return total;
}, [number]);

const handleClick=useCallback(()=>{
  console.log("handle Click",count);
},[count]);

  console.log("app render");
  return (
    <>
     <h1>My Learning app</h1>
     <h2>  counter: {count} </h2>
     <button onClick={()=>setCount(count+1)}>Increment</button>
     <h3>your current number:{number}</h3>
     <button onClick={()=>setNumber(number+100)}>Increment number</button>
     <h4>Total Prime number: {prime}</h4>
     <Sum number={number}></Sum>
     <button onClick={handleClick}>Click</button>
     </>
  );
}

export default App;
