import React, { useEffect, useRef } from "react";
import GraphicsLayer from "api/layers/GraphicsLayer";
import Sketch from "api/widgets/Sketch";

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
