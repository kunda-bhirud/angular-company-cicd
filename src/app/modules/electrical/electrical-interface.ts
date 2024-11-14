/**
 * Interface representing the user type for bike data response.
 */
export interface ElectricalUserType {
    specialization_id: number;
    name: string;
    icon: string;
    id: number;
    shop_name: string;
    address :string;
    year_of_establishment: number;
    latitude: number;
    longitude: number;
    opening_time: string;
    another_opening_time: string;
    closing_time: string;
    another_closing_time: string;
    closing_day: string;
    contact_number1: number;
    contact_number2?: number; 
    whatsapp_number?: number;
    image1?: string;
    image2?: string;
    image3?: string;
    electricalServiceId: number;
    email: string;
    facilities: string[]; 
    offered_services: string[];
    mode_of_payment: string[];
    event : string;
    studio_website :string;
    experience : number;
   
  }
  
 /**
 * Interface representing the API response format.
 */
  export interface ElectricalApiResponse {
    statusCode: number;
    body: ElectricalUserType[];
    status?: string;
    message?: string;
    data: ElectricalUserType ;
  }