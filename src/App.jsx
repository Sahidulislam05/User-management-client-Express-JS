import { Suspense } from "react";
import "./App.css";
import Users from "./Components/Users";

const userPromise = fetch("http://localhost:3000/users").then((res) =>
  res.json()
);

function App() {
  return (
    <>
      <h1>User Management</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <Users userPromise={userPromise}></Users>
      </Suspense>
    </>
  );
}

export default App;
