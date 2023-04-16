import React, { useRef, useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import "./index.scss";
import Wigdet from "./Wigdet";
import ArcGISMap from "api/Map";
import MapView from "api/views/MapView";

function App() {
  const mapDiv = useRef(null);
  const [view, setView] = useState(null);

  useEffect(() => {
    if (mapDiv.current) {
      const map = new ArcGISMap({
        basemap: "topo-vector",
      });

      const view = new MapView({
        container: mapDiv.current,
        map: map,
        zoom: 5,
        center: [90, 45],
      });
      setView(view);
    }
  }, []);

  return (
    <div className="h-full w-full p-0 m-0" ref={mapDiv}>
      <div className="absolute top-4 right-4">
        <Wigdet view={view} lya />
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
