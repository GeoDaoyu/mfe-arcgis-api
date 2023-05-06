import React, { useRef, useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import "./index.scss";
import ArcGISMap from "api/Map";
import MapView from "api/views/MapView";
import Wigdet from "sketch/Sketch";
import Panel from "panel/Panel";

function App() {
  const mapDiv = useRef(null);
  const [view, setView] = useState(null);

  useEffect(() => {
    if (mapDiv.current) {
      const map = new ArcGISMap({
        basemap: "satellite",
      });

      const mapView = new MapView({
        container: mapDiv.current,
        map: map,
        zoom: 5,
        center: [90, 45],
      });

      setView(mapView);
    }
  }, []);

  return (
    <div className="h-full w-full p-0 m-0" ref={mapDiv}>
      {/* <Panel className="absolute top-4 right-4" title="Wigdet from Remote">
        <Wigdet view={view} />
      </Panel> */}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
