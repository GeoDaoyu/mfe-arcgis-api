import React from "react";

export default ({ children, className, title}) => {
  return (
    <div className={"p-4 bg-red-300 " + className}>
      <h2 className="text-white text-2xl text-center mb-2">{title}</h2>
      {children}
    </div>
  );
};
