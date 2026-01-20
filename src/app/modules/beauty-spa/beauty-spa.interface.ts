/**
 * UserType interface defines the structure of the bike service data.
 * It represents the details of a bike service including its specialization, shop information, and offered services.
 */
export interface IBeautySpa {
  specialization_id?: number;
  name?: string;
  icon?: string;
  parlour_name?: string;
  experience?: number;
  address?: string;
   city?: string;      
  latitude?: number;
  longitude?: number;
  opening_time?: string;
  closing_time?: string;
  closing_day?: string;
  contact_number1?: string;
  contact_number2?: string; 
  whatsapp_number?: string; 
  image1?: string;
  image2?: string;
  image3?: string;
  offered_services?: string[];
  facilities?: string[];
  skin_care_treatments?: string[]; 
  makeup?: string[]; 
  hair_care?: string[]; 
  nails?: string[]; 
  massage?: string[]; 
  price_range?: string; 
  gmail?: string; 
  another_opening_time?: string; 
  another_closing_time?: string; 
  mode_of_payment?: string[]; 
  id?: number; 
}


export interface IBeautyApiResponse {
    parlour : IBeautySpa[];
    body: IBeautySpa[] | { data: IBeautySpa[] }
    statusCode: number;
   
    status?: string; 
    message?: string;
  }
  
