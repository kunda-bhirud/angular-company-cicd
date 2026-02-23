/**
 * UserType interface defines the structure of the bike service data.
 * It represents the details of a bike service including its specialization, shop information, and offered services.
 */
export interface ISalon {
  specialization_id: number;
  name: string;
  icon: string;
  salons_name: string;
  experience: number;
  address: string;
  latitude: number;
   currentIndex?: number;   // 👈 ADD THIS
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
  offered_services: string;
  facilities: string;
  skin_care_treatments: string; 
  makeup: string; 
  hair_care: string; 
  nails: string; 
  massage: string; 
  price_range: string; 
  gmail: string; 
  another_opening_time: string; 
  another_closing_time: string; 
  mode_of_payment: string; 
  id: number; 
}
export interface ISalonApiResponse {
    parlour : ISalon[];
    statusCode: number;
    body: ISalon[];
    status?: string; 
    message?: string;
  }