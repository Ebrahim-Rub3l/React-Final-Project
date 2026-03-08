import {useState } from "react";
import { CounterContext } from "../context";

const CounterContextProvider  = ({children}) => {
    const [showUsers, setShowUsers] = useState(false);

        const userOne = "Ebrahim";
        const userTwo = "Ahmed";

  const toggleUsers = () => setShowUsers(!showUsers);
 

    return(
        <CounterContext.Provider value= {{ userOne, userTwo, showUsers, toggleUsers }}>
            {children}
        </CounterContext.Provider>
    )
}

export default CounterContextProvider
