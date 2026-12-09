import React, { useState } from "react";
import GrandChild from "./GrandChild";

// Component Child
function Child() {
  return (
    <div className="p-10 bg-blue-200">
      <GrandChild />
    </div>
  );
}

export default Child;
