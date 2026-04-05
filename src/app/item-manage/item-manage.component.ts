import { Component } from '@angular/core';
import {
  InventoryService,
  ItemCategory,
  InventoryItem,
} from '../inventory.service';

@Component({
  selector: 'app-item-manage',
  standalone: false,
  templateUrl: './item-manage.component.html',
  styleUrls: ['./item-manage.component.css'],
})
export class ItemManageComponent {
  readonly categories: ItemCategory[] = [
    'Electronics',
    'Furniture',
    'Clothing',
    'Tools',
    'Miscellaneous',
  ];

  newItem = {
    name: '',
    category: 'Electronics' as ItemCategory,
    quantity: 0,
    price: 0,
    supplierName: '',
    popular: false,
    comment: '',
  };

  feedback = '';

  editLookupName = '';
  editItem: Partial<InventoryItem> | null = null;

  deleteName = '';

  constructor(private readonly inventory: InventoryService) {}

  get items(): InventoryItem[] {
    return this.inventory.getItems();
  }

  get popularItems(): InventoryItem[] {
    return this.inventory.getPopularItems();
  }

  clearFeedback(): void {
    this.feedback = '';
  }

  addItem(): void {
    this.clearFeedback();
    const res = this.inventory.addItem({
      name: this.newItem.name,
      category: this.newItem.category,
      quantity: Number(this.newItem.quantity),
      price: Number(this.newItem.price),
      supplierName: this.newItem.supplierName,
      popular: this.newItem.popular,
      comment: this.newItem.comment,
    });
    if (!res.ok) {
      this.feedback = res.message;
      return;
    }
    this.newItem = {
      name: '',
      category: 'Electronics',
      quantity: 0,
      price: 0,
      supplierName: '',
      popular: false,
      comment: '',
    };
    this.feedback = 'Item added.';
  }

  loadItemForEdit(): void {
    this.clearFeedback();
    const key = this.editLookupName.trim().toLowerCase();
    const found = this.items.find((i) => i.name.trim().toLowerCase() === key);
    if (!found) {
      this.editItem = null;
      this.feedback = 'No item found with that name.';
      return;
    }
    this.editItem = { ...found };
    this.feedback = 'Loaded — change fields and click Update.';
  }

  saveEdit(): void {
    this.clearFeedback();
    if (!this.editItem) {
      this.feedback = 'Load an item first.';
      return;
    }
    const res = this.inventory.updateByItemName(this.editLookupName, {
      name: this.editItem.name,
      category: this.editItem.category,
      quantity: Number(this.editItem.quantity),
      price: Number(this.editItem.price),
      supplierName: this.editItem.supplierName,
      popular: this.editItem.popular,
      comment: this.editItem.comment,
    });
    if (!res.ok) {
      this.feedback = res.message;
      return;
    }
    this.feedback = 'Item updated.';
    this.editItem = null;
    this.editLookupName = '';
  }

  confirmDelete(): void {
    this.clearFeedback();
    const name = this.deleteName.trim();
    if (!name) {
      this.feedback = 'Enter the item name to delete.';
      return;
    }
    const match = this.items.find(
      (i) => i.name.trim().toLowerCase() === name.toLowerCase(),
    );
    if (!match) {
      this.feedback = 'No item found with that name.';
      return;
    }
    const ok = window.confirm(`Delete "${match.name}"?`);
    if (!ok) {
      this.feedback = 'Delete cancelled.';
      return;
    }
    const res = this.inventory.deleteByItemName(match.name);
    if (!res.ok) {
      this.feedback = res.message;
      return;
    }
    this.deleteName = '';
    this.feedback = 'Item deleted.';
  }
}
