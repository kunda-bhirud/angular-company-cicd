/**
 * Interface representing the structure of hotel data.
 * @interface
 */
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
    contact_number1: string;
    contact_number2?: string; 
    whatsapp_number: string; 
    image1?: string;
    image2?: string;
    image3?: string;
    hotel_service_details_id: number;
    email: string;
    offered_services: string[]; 
    mode_of_payment: string | string[]; 
    facilities: string[];        
    seating_type: string[]; 
    experience: string; 
    restaurant_level: string;
    gmail: string;
    restaurant_website: string;
    speciality1?: string;
    speciality2?: string;
    speciality3?: string;
    another_opening_time?: string;
    another_closing_time?: string;
    category:string;
    availableDays: string[];
  }

 
/**
 * Interface representing the API response structure containing hotel data.
 * @interface
 */
  export interface ApiResponse {
    id: number;
    statusCode: number;
    body: UserType[];
    status?: string; 
    message?: string;
    
  }
