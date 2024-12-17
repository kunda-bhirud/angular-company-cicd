/**
 * Interface representing the structure of Chartered Accountant office data.
 * @interface
 */
export interface UserType {
    specialization_id: number;
    name: string;
    icon: string;
    id: number;
    office_name: string;
    chartered_accountant_name: string; // Renamed from school_name for relevance
    year_of_establishment: number;
    address?: string;
    latitude: number;
    longitude: number;
    opening_time: string;
    closing_time: string;
    closing_day: string;
    contact_number1: string;
    contact_number2?: string;
    whatsapp_number: string;
    specialization?: string; 
    image1?: string;
    image2?: string;
    image3?: string;
    chartered_accountant_service_details_id: number; // Renamed for consistency
    email: string;
    offered_services: string[];
    mode_of_payment: string[];
    facilities: string[];
    website: string; // Unified for better naming (instead of school_website)
    seating_type: string[];
    experience: string;
    service_level: string; // Changed from school_level for better context
    gmail: string;
    restaurant_website?: string; // Optional, considering it may not apply
    speciality1?: string;
    speciality2?: string;
    speciality3?: string;
    another_opening_time?: string;
    another_closing_time?: string;
    curriculum?: string; // Retained as optional, depending on specific use case
}

/**
 * Interface representing the API response structure containing Chartered Accountant office data.
 * @interface
 */
export interface ApiResponse {
    id: number;
    statusCode: number;
    body: UserType[];
    status?: string;
    message?: string;
}
