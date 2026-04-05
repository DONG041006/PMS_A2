import { Component } from '@angular/core';
import {
  InventoryItem,
  InventoryService,
  ItemCategory,
  StockStatus,
} from '../inventory.service';

@Component({
  selector: 'app-search',
  standalone: false,
  templateUrl: './search.component.html',
  styleUrl: './search.component.css',
})
export class SearchComponent {
  query = '';
  filterCategory: ItemCategory | '' = '';
  filterPopularOnly = false;
  filterStatus: StockStatus | '' = '';

  readonly categories: ItemCategory[] = [
    'Electronics',
    'Furniture',
    'Clothing',
    'Tools',
    'Miscellaneous',
  ];

  readonly statuses: StockStatus[] = [
    'In Stock',
    'Low Stock',
    'Out of Stock',
  ];

  results: InventoryItem[] = [];
  hasSearched = false;

  constructor(private readonly inventory: InventoryService) {}

  runSearch(): void {
    this.hasSearched = true;
    this.results = this.inventory.searchWithFilters(
      this.query,
      this.filterCategory,
      this.filterPopularOnly,
      this.filterStatus,
    );
  }
}
