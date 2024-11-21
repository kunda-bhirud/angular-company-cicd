/**
 * GymUser interface defines the structure of the gym service data.
 * It represents the details of a gym service including its specialization, shop information, and offered services.
 */
export interface GymUser {
    specialization_id: number;
    name: string;
    icon: string;
    id: number;
    gym_name: string;
    year_of_establishment: number;
    address: string;
    latitude: number;
    longitude: number;
    opening_time: string;
    closing_time: string;
    closing_day: string;
    contact_number1: number;
    contact_number2?: number; 
    whatsapp_number?: number; 
    image1?: string;
    image2?: string;
    image3?: string;
    gym_service_details_id: number;
    email: string;
    offered_services: string[];
    facilities: string[];
    gym_website: string;
  
  }
  
  /**
   * ApiResponse interface defines the structure of the response from the bike service API.
   * It contains the status of the response and the bike service details.
   */
  export interface GymApiResponse {
    
    gym: GymUser[];
    statusCode: number;
    body: GymUser[];
    status?: string; 
    message?: string;
  }
  
