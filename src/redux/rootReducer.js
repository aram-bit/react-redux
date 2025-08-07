import { combineReducers } from "redux";
import cakeReducer from "./cake/cakeReducer";
import icecreamReducer from "./ice-cream/icecreamReducer";
import usersReducer from "./users/usersReducer";

const rootReducer = combineReducers({
  cake: cakeReducer,
  icecream: icecreamReducer,
  users:usersReducer
});
export default rootReducer;
