import React from"react";

const Sum=React.memo(()=>{
    function calculateSum(){
    let sum=0;
    for(let i=1;i<=1000;i++)
    {
        sum+=i;
    }
    return sum;
  }
const total=calculateSum();
  console.log("sum render");

return (
    <>
    <h1>This is our Math library</h1>
    <h2>Sum:{total}</h2>
    </>

)



})



export default Sum;