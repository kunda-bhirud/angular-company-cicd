import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface Wedding {
  wedding_name: string;
  image1: string;
  image2: string;
  image3: string;
  year_of_establishment: number;
  opening_time: string;
  closing_time: string;
  closing_day: string;
  curriculum: string;
  address: string;
  whatsapp_number: string;
  contact_number1: string;
}

@Component({
  selector: 'app-wedding-list',
  templateUrl: './wedding-list.component.html',
  styleUrls: ['./wedding-list.component.css']
})
export class WeddingListComponent {
  mockWeddingList: Wedding[] = [
    {
      wedding_name: 'Wedding A',
      image1: 'https://tse4.mm.bing.net/th?id=OIP.AGpgOc72vdbWI-fulFY5igHaEK&pid=Api&P=0&h=180',
      image2: 'https://tse4.mm.bing.net/th?id=OIP.iGrzSTZUoEgCRCdwP_fdEwHaHa&pid=Api&P=0&h=180',
      image3: 'https://tse2.mm.bing.net/th?id=OIP.TtoF7J9rbbvfnL8BP_TGqwHaJQ&pid=Api&P=0&h=180',
      year_of_establishment: 1995,
      opening_time: '9:00 AM',
      closing_time: '5:00 PM',
      closing_day: 'Sunday',
      curriculum: 'Traditional Wedding',
      address: '123 Wedding Street, Cityville',
      whatsapp_number: '+1234567890',
      contact_number1: '+1234567890'
    },
    {
      wedding_name: 'Wedding B',
      image1: 'https://tse4.mm.bing.net/th?id=OIP.iGrzSTZUoEgCRCdwP_fdEwHaHa&pid=Api&P=0&h=180',
      image2: 'http://pakistaninvogue.com/wp-content/uploads/2023/03/IMG-20230222-WA0002.jpg',
      image3: 'https://tse2.mm.bing.net/th?id=OIP.TtoF7J9rbbvfnL8BP_TGqwHaJQ&pid=Api&P=0&h=180',
      year_of_establishment: 2000,
      opening_time: '10:00 AM',
      closing_time: '6:00 PM',
      closing_day: 'Monday',
      curriculum: 'Modern Wedding',
      address: '456 Celebration Avenue, Towncity',
      whatsapp_number: '+0987654321',
      contact_number1: '+0987654321'
    }
    
  ];

  constructor(private router: Router) {}  // Inject Router service

  /**
   * Navigates to wedding details page for the selected wedding.
   * @param wedding - The selected wedding to navigate to.
   */
  navigateToWeddingDetails(wedding: Wedding): void {
    // Log to verify the wedding object before navigating
    console.log('Navigating to:', wedding);
    // Navigate to the wedding details page, passing wedding information as query parameters or state
    this.router.navigate(['/wedding-details'], { state: { wedding } });
  }

  openWhatsAppChat(whatsappNumber: string): void {
    window.open(`https://wa.me/${whatsappNumber}`, '_blank');
  }

  makePhoneCall(contactNumber: string): void {
    window.location.href = `tel:${contactNumber}`;
  }

  onGetDirection(address: string): void {
    console.log('Getting directions to:', address);
  }
  
}
