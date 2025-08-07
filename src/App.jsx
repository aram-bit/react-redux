import React from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import Cake from "./components/Cake";
import HooksCake from "./components/HooksCake";
import IceCream from "./components/IceCream";
import CakeWithPayload from "./components/CakeWithPayload";
import Users from "./components/Users";
function App() {
  return (
      <div>
        <CakeWithPayload/>
        <Cake/>
        <HooksCake/>
        <IceCream/>
        <Users/>
      </div>
  );
}

export default App;
