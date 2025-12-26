/**
 * Interface representing the structure of sports data.
 */
export interface SportsType {
    id: number;

    // Basic Info
    sport_name: string;               // e.g., Cricket, Badminton
    category: 'Indoor' | 'Outdoor';   // indoor/outdoor
    description?: string;

    // Location
    address: string;
    latitude?: number;
    longitude?: number;

    // Images
    image1?: string;
    image2?: string;
    image3?: string;

    // Contact Details
    contact_number1: string;
    contact_number2?: string;
    whatsapp_number?: string;
    email?: string;
    website?: string;

    // Facility / Features
    coaching_available: boolean;
    coach_name?: string;
    experience_years?: number;

    available_slots: string[];        // e.g., ["6AM–8AM", "4PM–6PM"]
    fees?: string;                    // e.g., "₹1500 / month"

    equipment_provided?: string[];    // e.g., ["Racket", "Shuttle"]
    amenities?: string[];             // e.g., ["Parking", "Drinking Water"]

    // Payment Modes
    mode_of_payment?: string[];       // e.g., ["Cash", "UPI"]

    // Additional
    specialization_id?: number;
}
