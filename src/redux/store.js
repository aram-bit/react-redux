import { applyMiddleware, createStore } from "redux";
import { thunk } from "redux-thunk";
import rootReducer from "./rootReducer";
// import { composeWithDevTools } from "redux-devtools-extension";
// import { logger } from "redux-logger";
const store = createStore(rootReducer, applyMiddleware(thunk));
export default store;
