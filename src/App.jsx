import React from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import Cake from "./components/Cake";
import HooksCake from "./components/HooksCake";
import IceCream from "./components/IceCream";
import CakeWithPayload from "./components/CakeWithPayload";
function App() {
  return (
    <Provider store={store}>
      <div>
        <CakeWithPayload/>
        <Cake/>
        <HooksCake/>
        <IceCream/>
      </div>
    </Provider>
  );
}

export default App;
