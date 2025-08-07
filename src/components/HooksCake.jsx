import { useDispatch, useSelector } from "react-redux";
import buyCake from "../redux/cake/cakeActions";

function HooksCake(props) {
  const numOfCakes = useSelector((state) => state.cake.numOfCakes);
  const dispatch = useDispatch();
  return (
    <div>
      <h2>cake numbers{numOfCakes}</h2>
      <button onClick={()=>dispatch(buyCake())}>buy cake</button>
    </div>
  );
}
export default HooksCake;
