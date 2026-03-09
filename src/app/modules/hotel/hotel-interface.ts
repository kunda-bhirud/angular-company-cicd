/**
 * @interface UserType
 * @description Interface for representing detailed hotel information.
 */
export interface UserType {
    specialization_id: number;
    name: string;
    icon: string;
    id: number;
    hotel_name: string;
    year_of_establishment: number;
    address: string;
    latitude: number;
    longitude: number;
    opening_time: string;
  
    closing_time: string;
    closing_day?: string;
    city:string;
    contact_number1: number;
    contact_number2?: number; 
    whatsapp_number?: number; 
    image1?: string;
    image2?: string;
    image3?: string;
    hotel_details_id: number;
    email: string;
    facilities: string[];
    offered_services: string[];
    experience: string; 
    hotel_level: string;
    gmail: string;
    hotel_website: string;
    another_closing_time: string;
   another_opening_time: string;
  }
/**
 * @interface ApiResponse
 * @description Interface for standardizing API responses containing hotel data.
 */
  export interface ApiResponse {
    data: UserType[];
    id: number;
    statusCode: number;
    body: UserType[];
    status?: string; 
    message?: string;
  }
