/**
 * Interface representing a plywood user's details.
 */
export interface IPlywood {
    specialization_id: number;
    name: string;
    image1: string | undefined;
    icon: string | undefined;
    image2: string | undefined;
    image3: string | undefined;
    specialization_name: string | undefined;
    source: string;
    shop_name: string;
    year_of_establishment: number;
    address: string;
    latitude: number;
    longitude: number;
    opening_time: string;
    city:string;
    closing_time: string;
    closing_day: string;
    contact_number1: number;
    contact_number2?: number; 
    whatsapp_number?: number; 
    bike_service_details_id: number;
    gmail: string;
    facilities: string | string[];  
    offered_services:  string[]; 
    another_opening_time: string;
    another_closing_time: string;
    id: number;
    mode_of_payment: string[];
    experience: string;
  }
  
  /**
 * Interface representing the API response structure for fetching paint user details.
 */
  export interface IPlywoodApiResponse {
    statusCode: number;
    body: IPlywood[];
    /** Optional status message from the API (optional) */
    status?: string; 
    message?: string;
  }
