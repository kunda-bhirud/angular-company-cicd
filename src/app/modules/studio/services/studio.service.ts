import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StudioService {

  constructor() { }

  getHospitalDetails() {
    return [
      {
        id: 1,
        name: 'SB Photographers',
        offered_services: 'Photographers, Pre wedding Photographers, Birthday Party Photographers, Product Photographers',
        facilities: 'Emergency Services, Radiology, Blood Bank, Cafeteria',
        treatments: 'Pulmonology, Gastroenterology, Pediatrics, ENT',
        surgeries: 'Appendectomy, Gallbladder Surgery, Spinal Surgery, Cataract Surgery',
        mode_of_payment: 'Cash, Insurance, Bank Transfer, Mobile Payment',
        gmail: 'photostudio@jalgon.com',
        another_opening_time: '6 AM',
        another_closing_time: '7 PM',
        first_visiting_fees: '$50',
        second_visiting_fees: '$30',
      },
      {
        id: 2,
        name: 'Health Plus Hospital',
        offered_services: 'Wedding Photographers, Event Photographers, Corporate Photographers',
        facilities: 'Emergency Services, Radiology, Blood Bank, Cafeteria',
        treatments: 'Pulmonology, Gastroenterology, Pediatrics, ENT',
        surgeries: 'Appendectomy, Gallbladder Surgery, Spinal Surgery, Cataract Surgery',
        mode_of_payment: 'Cash, Insurance, Bank Transfer, Mobile Payment',
      },
    ];
  }

}
