import React from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import Cake from "./components/Cake";
function App() {
  return (
    <Provider store={store}>
      <div>
        <Cake/>
      </div>
    </Provider>
  );
}

export default App;
