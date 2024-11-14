// Define the UserType interface for the hotel data response
export interface UserType {
    specialization_id: number;
    name: string;
    icon: string;
    id: number;
    shop_name: string;
    year_of_establishment: number;
    address: string;
    latitude: number;
    longitude: number;
    opening_time: string;
    closing_time: string;
    closing_day: string;
    contact_number1: number;
    contact_number2?: number; // Optional field
    whatsapp_number?: number; // Optional field
    image1?: string;
    image2?: string;
    image3?: string;
    hotel_service_details_id: number;
    email: string;
    facilities: string;
    offered_services: string[];
    mode_of_payment: string[];
    experience: string; 
    hotel_level: string;
    gmail: string;
    shop_website: string;
    another_opening_time?: string;
  another_closing_time?: string;
    
  }
  // Define the ApiResponse interface
  export interface ApiResponse {
    id: number;
    statusCode: number;
    body: UserType[];
    status?: string; // Optional field, adjust based on actual API response fields
    message?: string;
  }
