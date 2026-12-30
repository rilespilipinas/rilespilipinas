// Only the parts of Leaflet the maps use, with its styles, so a map downloads one small file.
// These are Leaflet's own source files, not its public entry, so package.json holds it at one version.
// A new map feature, such as a popup or a marker, needs its import here and its rules in leaflet.css.
import { Map } from 'leaflet/src/map/Map.js';
import 'leaflet/src/map/handler/Map.BoxZoom.js';
import 'leaflet/src/map/handler/Map.DoubleClickZoom.js';
import 'leaflet/src/map/handler/Map.Drag.js';
import 'leaflet/src/map/handler/Map.Keyboard.js';
import 'leaflet/src/map/handler/Map.ScrollWheelZoom.js';
import 'leaflet/src/map/handler/Map.TouchZoom.js';
import 'leaflet/src/control/Control.Zoom.js';
import 'leaflet/src/control/Control.Attribution.js';
import { SVG } from 'leaflet/src/layer/vector/SVG.js';
import styles from '../styles/leaflet.css?inline';

export { createMap as map } from 'leaflet/src/map/Map.js';
export { default as Browser } from 'leaflet/src/core/Browser.js';
export { tileLayer } from 'leaflet/src/layer/tile/TileLayer.js';
export { polyline } from 'leaflet/src/layer/vector/Polyline.js';
export { circle } from 'leaflet/src/layer/vector/Circle.js';
export { circleMarker } from 'leaflet/src/layer/vector/CircleMarker.js';
export { tooltip } from 'leaflet/src/layer/Tooltip.js';
export { toLatLngBounds as latLngBounds } from 'leaflet/src/geo/LatLngBounds.js';

// Lines and circles are always drawn as SVG. Leaflet's own version of this also brings in its canvas code.
Map.include({ getRenderer() {
  this._renderer ??= new SVG();
  if (!this.hasLayer(this._renderer)) this.addLayer(this._renderer);
  return this._renderer;
} });

document.head.append(Object.assign(document.createElement('style'), { textContent: styles }));
