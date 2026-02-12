// UserType interface for the bike data response
export interface UserType {
    specialization_id: number;
    name: string;
    icon: string;
    id: number;
    studio_name: string;
    body:string;
    address :string;
    latitude: number;
    longitude: number;
    opening_time: string;
    closing_time: string;
    closing_day: string;
    city:string;
    contact_number1: number;
    contact_number2?: number; 
    whatsapp_number?: number;
    image1?: string;
    image2?: string;
    image3?: string;
    studio_service_details_id: number;
    studio_details_id: number;
  advertising: string;
  email: string;
    facilities: string;
    offered_services: string;
    event : string;
    studio_website :string;
    experience : number;
  }
  
  // ApiResponse interface
  export interface ApiResponse {
    statusCode: number;
    body: UserType[];
    status?: string;
    message?: string;
    data: UserType ;
  }