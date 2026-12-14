import React from "react";

// Forwarding refs: lets a parent hold a ref to the real <input> DOM node.
const FancyInput = React.forwardRef((props, ref) => (
  <input ref={ref} className="input" {...props} />
));
FancyInput.displayName = "FancyInput";
export default FancyInput;
