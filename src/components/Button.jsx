import React from "react";

function Button({ onClick, children ,className,style}) {
  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      style={style}
    >
      {children}
    </button>
  );
}

export default Button;
