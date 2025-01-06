export interface GoldshopUserType 
{
    created_at: string;
    closeAll: any;
    open: any;
    type: string [];
    specialization_id: number;
    name: string;
    icon: string;
    id: number;
    shop_name: string;
    address :string;
    latitude: number;
    longitude: number;
    opening_time: string;
    another_opening_time: string;
    closing_time: string;
    year_of_establishment : number;
    another_closing_time: string;
    closing_day: string;
    contact_number1: number;
    contact_number2?: number; 
    whatsapp_number?: number;
    image1?: string;
    image2?: string;
    image3?: string;
    goldshopId: number;
    email: string;
    event : string;
    shop_website :string;
    experience : number;
    facilities: string[]; 
    offered_services: string[];
    mode_of_payment: string[];
    
  }
  
  // ApiResponse interface
  export interface GlodShopApiResponse {
    length: number;
    statusCode: number;
    body:GoldshopUserType [];
    status?: string;
    message?: string;
    data: GoldshopUserType  ;
  }