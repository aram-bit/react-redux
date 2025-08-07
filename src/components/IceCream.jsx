import React from "react";
import { useDispatch, useSelector } from "react-redux";
import buyIcecream from "../redux/ice-cream/icecreamActions";

function IceCream() {
  const numOfIcecream = useSelector((state) => state.icecream.numOfIcecream);
  const dispatch = useDispatch();
  return (
    <div>
      <h2>ice-creams numbers{numOfIcecream}</h2>
      <button onClick={() => dispatch(buyIcecream())}>buy ice-cream</button>
    </div>
  );
}

export default IceCream;
