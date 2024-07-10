
// declare namespace google {
//     export namespace maps {
//       export interface LatLngLiteral {
//         lat: number;
//         lng: number;
//       }
  
//       export interface MapOptions {
//         zoom?: number;
//         center?: LatLngLiteral;
//       }
  
//       export class DirectionsRenderer {
//         setMap(map: Map): void;
//         setDirections(directions: DirectionsResult): void;
//       }
  
//       export class Map {
//         constructor(element: HTMLElement, options: MapOptions);
//       }
  
//       export class DirectionsService {
//         route(request: DirectionsRequest, callback: (result: DirectionsResult, status: DirectionsStatus) => void): void;
//       }
  
//       export interface DirectionsRequest {
//         origin: LatLngLiteral | string;
//         destination: LatLngLiteral | string;
//         travelMode: TravelMode;
//       }
  
//       export interface DirectionsResult {}
  
//       export enum TravelMode {
//         DRIVING,
//         BICYCLING,
//         TRANSIT,
//         WALKING
//       }
  
//       export enum DirectionsStatus {
//         OK,
//         NOT_FOUND,
//         ZERO_RESULTS,
//         MAX_WAYPOINTS_EXCEEDED,
//         INVALID_REQUEST,
//         OVER_QUERY_LIMIT,
//         REQUEST_DENIED,
//         UNKNOWN_ERROR
//       }
//     }
//   }
  