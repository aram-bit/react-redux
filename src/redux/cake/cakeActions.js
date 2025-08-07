import { BUY_CAKE } from "./cakeTypes";

function buyCake(numbers=1) {
  return { type: BUY_CAKE, payload: numbers };
}
export default buyCake;
