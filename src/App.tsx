import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Stack from "./Stack";
import { user } from './User';
import RandomNumber from './RandomNumber';
import StringStack from './StringStack';
import Button from './Button';
import Counter from './Counter';

export interface CounterProps {
  count: number;
  setCount: (count: number) => void;
};



function App() {
  const words = ["React", "TypeScript", "idk", "omer"];
  const [count, setCount] = useState<number>(1);


  return (
    <>
      {/* <h1>number is: {RandomNumber()}</h1>
      <h1>User Information</h1>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
      <p>Status: {user.isActive ? "Active" : "Inactive"}</p>
      <StringStack items={["a", "b", "c"]} />  


      <Stack>
        <div>Apple</div>
        <div>Banana</div>
        <div>Grape</div>
      </Stack> */}
      <Counter count={count} setCount={setCount}/>
      <Button count={count} setCount={setCount}/>
    </>
  );
}

export default App;

