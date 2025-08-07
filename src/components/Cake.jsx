import React from "react";
import buyCake from "../redux/cake/cakeActions";
import { connect } from "react-redux";

function Cake(props) {
  return (
    <div>
      <h2>cake numbers{props.numOfCakes}</h2>
      <button onClick={props.buyCake}>buy cake</button>
    </div>
  );
}

// export default Cake;
const mapStateToProps = (state) => {
  return { numOfCakes: state.cake.numOfCakes };
};
const mapDispatchToProps = (dispatch) => {
  return { buyCake: () => dispatch(buyCake()) };
};
export default connect(mapStateToProps, mapDispatchToProps)(Cake);
