import React from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import Cake from "./components/Cake";
import HooksCake from "./components/HooksCake";
function App() {
  return (
    <Provider store={store}>
      <div>
        <Cake/>
        <HooksCake/>
      </div>
    </Provider>
  );
}

export default App;
