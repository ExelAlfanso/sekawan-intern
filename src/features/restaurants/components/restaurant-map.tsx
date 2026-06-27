import {
  Map as MapView,
  Marker,
  NavigationControl,
} from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";

interface RestaurantMapProps {
  latitude: number;
  longitude: number;
  name: string;
}

export function RestaurantMap({
  latitude,
  longitude,
  name,
}: RestaurantMapProps) {
  return (
    <div className="h-[300px] w-full overflow-hidden">
      <MapView
        initialViewState={{
          latitude,
          longitude,
          zoom: 15,
        }}
        mapStyle="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json"
        style={{ width: "100%", height: "100%" }}
      >
        <NavigationControl position="top-right" />
        <Marker anchor="bottom" latitude={latitude} longitude={longitude}>
          <div className="flex flex-col items-center">
            <div className="rounded bg-primary px-2 py-1 font-medium text-white text-xs shadow-md">
              {name}
            </div>
            <div className="h-0 w-0 border-x-4 border-x-transparent border-t-4 border-t-primary" />
          </div>
        </Marker>
      </MapView>
    </div>
  );
}
