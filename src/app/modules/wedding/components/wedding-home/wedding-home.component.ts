import { Component, ChangeDetectorRef, TemplateRef, ViewChild, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-wedding-home',
  templateUrl: './wedding-home.component.html',
  styleUrls: ['./wedding-home.component.css']
})
export class WeddingHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  weddingCategories: any[] = [];
  originalWeddingCategories: any[] = [];
  showSearchCategory = false;
  loading = true;

  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;

  images: string[] = [
    'https://static.vecteezy.com/system/resources/previews/003/418/290/non_2x/wedding-marriage-ceremony-horizontal-vector.jpg',
  ];
  errorMessage = '';

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.fetchWeddingCategories();
  }

  fetchWeddingCategories() {
    // Simulating a service call
    this.loading = true;
    setTimeout(() => {
      this.weddingCategories = [
        {
          category: 'Wedding Planning',
          types: ['Banquet Halls', 'Catering Services', 'Stage Decorators', 'Photographers'],
        },
        {
          category: 'Wedding Plannings for Bride',
          types: ['Bridal Wear', 'Jewellery Showrooms', 'Makeup Artists', 'Mehendi Artists', 'Hair Stylists', 'Salons'],
        },
        {
          category: 'Wedding Plannings for Groom',
          types: ['Wedding Suits', 'Salons for Men', 'Horses on Hire', 'Bachelor Party', 'Makeup Artists', 'Hair Stylists For Men'],
        },
      ];
      this.originalWeddingCategories = [...this.weddingCategories];
      this.loading = false;
      this.cdr.detectChanges();
    }, 1000);
  }

  filterWedding() {
    if (this.filterData.searchTerm.trim() !== '') {
      this.weddingCategories = this.originalWeddingCategories.map(category => ({
        ...category,
        types: category.types.filter((type: string) =>
          type.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
        ),
      })).filter(category => category.types.length > 0);
      this.showSearchCategory = true;
    } else {
      this.weddingCategories = [...this.originalWeddingCategories];
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  onSearchServiceEntered(searchValue: string) {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterWedding();
  }
    /** Closes any open error dialogs. */
  closeErrorDialog() {
    this.dialog.closeAll();
  }
  navigateToWeddingDetails(specializationId: string) {
    // Navigate to the wedding details page with the specializationId
    this.router.navigate([`/wedding-list/${specializationId}`]);
  }
  

}
