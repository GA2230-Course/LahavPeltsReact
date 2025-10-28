import { useState } from "react";
import Button from "./Button";
import type { CounterProps} from "./App";


function Counter({count}: CounterProps) {
        const containsSeven = count.toString().includes("7");
        const isDivisibleBySeven = count % 7 == 0;
        
        return (
          <div>
            {/* {(containsSeven || isDivisibleBySeven) && (
              <img
                src="Explosion.png"
                alt="Explosion"
                style={{ width: "300px", height: "200px", marginTop: "1rem" }}
              />
            )} */}
        
      
    <h1>Counter: {count}</h1>
    </div>
  );
}
   


export default Counter;