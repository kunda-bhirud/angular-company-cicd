// UserType interface for the bike data response
export interface ISteel {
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
    another_closing_time: string;
    closing_day: string;
    contact_number1: number;
    contact_number2?: number; 
    whatsapp_number?: number;
    image1?: string;
    image2?: string;
    image3?: string;
    stainlessSteelId: number;
    email: string;
    facilities: string;
    offered_services: string;
    event : string;
    studio_website :string;
    experience : number;
    mode_of_payment : string;
    
  }
  
  // ApiResponse interface
  export interface IStainlessSteelApiResponse {
    statusCode: number;
    body:ISteel[];
    status?: string;
    message?: string;
    data: ISteel ;
  }