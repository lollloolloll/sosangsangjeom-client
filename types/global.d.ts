// types/naver-maps.d.ts
export {};

declare global {
  interface Window {
    naver: typeof naver;
  }

  namespace naver.maps {
    class LatLng {
      constructor(lat: number, lng: number);
      lat(): number;
      lng(): number;
    }

    interface MarkerOptions {
      position: LatLng;
      map?: Map | null;
      title?: string;
      icon?: string | Symbol | MarkerIcon;
      animation?: any;
      clickable?: boolean;
      draggable?: boolean;
      visible?: boolean;
      zIndex?: number;
    }

    interface MarkerIcon {
      url: string;
      size?: Size;
      origin?: Point;
      anchor?: Point;
      scaledSize?: Size;
    }

    class Marker {
      constructor(options: MarkerOptions);
      getPosition(): LatLng;
      setPosition(position: LatLng): void;
      getMap(): Map | null;
      setMap(map: Map | null): void;
      setVisible(visible: boolean): void;
      setTitle(title: string): void;
      setIcon(icon: string | Symbol | MarkerIcon): void;
      setZIndex(zIndex: number): void;
      setClickable(clickable: boolean): void;
      setDraggable(draggable: boolean): void;
    }

    class Map {
      constructor(element: HTMLElement, options?: MapOptions);
      getCenter(): LatLng;
      setCenter(latlng: LatLng): void;
      getZoom(): number;
      setZoom(zoom: number): void;
      panTo(latlng: LatLng): void;
      getBounds(): LatLngBounds;
    }

    interface MapOptions {
      center: LatLng;
      zoom?: number;
      mapTypeId?: string;
      minZoom?: number;
      maxZoom?: number;
      zoomControl?: boolean;
      zoomControlOptions?: any;
    }

    class Size {
      constructor(width: number, height: number);
    }

    class Point {
      constructor(x: number, y: number);
    }

    class LatLngBounds {
      constructor(sw: LatLng, ne: LatLng);
      getSW(): LatLng;
      getNE(): LatLng;
    }

    class Event {
      static addListener(
        instance: any,
        name: string,
        handler: (...args: any[]) => void
      ): void;
      static addDOMListener(
        instance: any,
        name: string,
        handler: (...args: any[]) => void
      ): void;
    }
  }
}
<<<<<<< HEAD

export {};

declare global {
  interface Window {
    naver: any;
  }
}
=======
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
