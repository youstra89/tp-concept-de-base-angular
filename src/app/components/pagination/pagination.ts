import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'app-pagination',
  imports: [],
  templateUrl: './pagination.html',
  styleUrl: './pagination.css',
})
export class Pagination implements OnInit {
  @Input() totalItems!: number;
  @Input() itemsPerPage!: number;
  @Input() currentPage!: number;
  @Input() totalPages!: number;
  pageIndices : number[] = [];


// Handler for page navigation
  @Output() pageChange = new EventEmitter<number>();

  ngOnInit(): void {
    this.pageIndices = Array.from({ length: this.totalPages }, (_, i) => i + 1);
    console.log(this.totalItems, this.pageIndices)
  }

  goToPage(page: number) {
    console.log(page)
    const totalPages = Math.ceil(this.totalItems / this.itemsPerPage);

    if (page < 0 || page > totalPages || page === this.currentPage) {
      return; // Prevent navigating out of bounds
    }

    this.currentPage = page;
    this.pageChange.emit(page);
  }

}
