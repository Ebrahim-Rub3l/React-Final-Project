import React, { useContext } from "react"
import { CounterContext } from "../context"

function Header () {
  const { userOne, userTwo, showNames, toggleNames } = useContext(CounterContext);

  return (
    <div style={{ padding: 20 }}>
      <button onClick={toggleNames}>
        {showNames ? "Hide Names" : "Show Names"}
      </button>

      {showNames && (
        <div style={{ marginTop: 20 }}>
          <h3>User One: {userOne}</h3>
          <h3>User Two: {userTwo}</h3>
        </div>
      )}
    </div>
  );
}

export default Header