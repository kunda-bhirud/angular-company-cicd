import { CommonModule } from '@angular/common';
import {
  Component,
  ChangeDetectorRef,
  TemplateRef,
  ViewChild,
  OnInit
} from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

import { SharedModule } from '../../../Shared/Components/shared/shared.module';
import { BeautySpaService } from '../../services/beauty-spa.service';
import { IBeautySpa } from '../../beauty-spa.interface';

@Component({
  selector: 'app-beauty-spa-home',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './beauty-spa-home.component.html',
  styleUrls: ['./beauty-spa-home.component.css']
})
export class BeautySpaHomeComponent implements OnInit {

  beautySpaList: IBeautySpa[] = [];
  filteredBeautySpaList: IBeautySpa[] = [];
  loading = false;
  

  images: string = '../../../../../assets/spa.jpeg';

  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;

  constructor(
    private beautySpaService: BeautySpaService,
    private router: Router,
    private dialog: MatDialog
  ) {}

 ngOnInit(): void {
  if (this.beautySpaList.length === 0) {
    this.loading = true;
    this.getBeautySpa();
  } else {
    this.loading = false;
  }
}

  getBeautySpa(): void {
  this.beautySpaService.getBeautySpaData(1).subscribe({
    next: (res: any) => {
      this.beautySpaList = res?.body ?? [];
      this.filteredBeautySpaList = [...this.beautySpaList];
      this.loading = false;
    },
    error: () => {
      this.loading = false;
      this.showErrorDialog('Error loading data');
    }
  });
}

  // 🔍 SEARCH (THIS IS THE FIX)
 onSearchServiceEntered(text: string) {
  const value = text.trim().toLowerCase();

  if (!value) {
    this.filteredBeautySpaList = [];
    return;
  }

  this.filteredBeautySpaList = this.beautySpaList.filter(spa =>
    (spa.name || spa.parlour_name || '').toLowerCase().includes(value)
  );
}


  loadBeautySpa(id?: number): void {
    if (!id) {
      this.showErrorDialog('Specialization ID missing');
      return;
    }
    this.router.navigate(['/beauty-spa-list', id]);
  }

  handleSpaImgError(event: any): void {
    event.target.src = 'assets/beautyspa-thumbnail.jpg';
  }

  showErrorDialog(message: string): void {
    this.dialog.open(this.errorDialog, { data: { message } });
  }

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }
}
