import React from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import Cake from "./components/Cake";
import HooksCake from "./components/HooksCake";
import IceCream from "./components/IceCream";
function App() {
  return (
    <Provider store={store}>
      <div>
        <Cake/>
        <HooksCake/>
        <IceCream/>
      </div>
    </Provider>
  );
}

export default App;
