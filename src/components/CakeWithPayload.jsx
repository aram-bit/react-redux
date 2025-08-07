import { useDispatch, useSelector } from "react-redux";
import buyCake from "../redux/cake/cakeActions";
import { useState } from "react";

function CakeWithPayload(props) {
    const[numbers,setNumbers]=useState(1)
  const numOfCakes = useSelector((state) => state.cake.numOfCakes);
  const dispatch = useDispatch();
  return (
    <div>
      <h2>cake numbers{numOfCakes}</h2>
      <input type="number" onChange={e=>setNumbers(e.target.value)}/>
      <button onClick={()=>dispatch(buyCake(numbers))}>buy {numbers}cake</button>
    </div>
  );
}
export default CakeWithPayload;
