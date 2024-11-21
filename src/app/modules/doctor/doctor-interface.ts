/**
 * @interface UserType
 * @description Interface for representing detailed doctor information.
 */
export interface UserType {
    Specialization_id: number;
    name: string;
    hospital_name: string;
    icon?: string;
    id: number;
    doctor_name: string;
    year_of_establishment: number;
    address: string;
    latitude: number;
    longitude: number;
    opening_time: string;
    closing_time: string;
    closing_day: string;
    contact_number1: string;
    contact_number2?: number; 
    contactNumber: string;
    whatsapp_number?: string; 
    image1?: string;
    image2?: string;
    image3?: string;
    doctor_service_details_id: number;
    email: string;
    experience: string; 
    doctor_level: string;
    gmail: string;
    doctor_website: string;
    specialization: string;
    imageUrl?: string;
    another_opening_time?: string;
    another_closing_time?: string;
    first_visiting_fees?: string;
    second_visiting_fees?: string;
    offered_services?: string;
    facilities?: string;
    treatments?: string;
    surgeries?: string;
    mode_of_payment?: string;
  }
/**
 * @interface ApiResponse
 * @description Interface for standardizing API responses containing doctor data.
 */

export interface ApiResponse<T = any> {
  id: number;
  body: T;
  status: string;
  message?: string;
  error?: string;
  statusCode: number;
}

