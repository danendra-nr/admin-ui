import React, { useContext, useState } from "react";
import Child from "./Child";
import { CounterContext } from "../context/counterContext";

// Component Parent
function Parent() {
  const { count, setCount } = useContext(CounterContext);

  return (
    <div className="p-10 bg-gray-200 text-2xl">
      Parent, count : {count}
      <button
        className="ms-2 p-2 bg-gray-300 rounded-md border"
        onClick={() => setCount(count + 1)}
      >
        Tambah
      </button>
      <Child />
    </div>
  );
}

export default Parent;
