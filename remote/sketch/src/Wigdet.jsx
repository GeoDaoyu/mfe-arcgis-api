import React, { useEffect, useRef } from "react";
const { GraphicsLayer, Sketch } = require("api/api").default;

export default ({ view }) => {
  const ref = useRef();
  useEffect(() => {
    if (view && ref.current) {
      const graphicsLayer = new GraphicsLayer();
      view.map.add(graphicsLayer);
      const sketch = new Sketch({
        container: ref.current,
        layer: graphicsLayer,
        view: view,
        creationMode: "update",
      });
    }
  }, [view]);
  return <div ref={ref}></div>;
};
