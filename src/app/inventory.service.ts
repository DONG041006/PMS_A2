import { Injectable } from '@angular/core';

export type ItemCategory =
  | 'Electronics'
  | 'Furniture'
  | 'Clothing'
  | 'Tools'
  | 'Miscellaneous';

export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export interface InventoryItem {
  id: number;
  name: string;
  category: ItemCategory;
  quantity: number;
  price: number;
  supplierName: string;
  stockStatus: StockStatus;
  popular: boolean;
  comment?: string;
}

export function stockStatusFromQuantity(q: number): StockStatus {
  if (q <= 0) {
    return 'Out of Stock';
  }
  if (q <= 5) {
    return 'Low Stock';
  }
  return 'In Stock';
}

@Injectable({
  providedIn: 'root',
})
export class InventoryService {
  private items: InventoryItem[] = [
    {
      id: 1,
      name: 'Laptop Pro 14',
      category: 'Electronics',
      quantity: 10,
      price: 1899,
      supplierName: 'TechSupply Co',
      stockStatus: 'In Stock',
      popular: true,
      comment: 'Store display model available',
    },
    {
      id: 2,
      name: 'Office Chair',
      category: 'Furniture',
      quantity: 4,
      price: 249,
      supplierName: 'Comfort Seating',
      stockStatus: 'Low Stock',
      popular: false,
    },
    {
      id: 3,
      name: 'Work Boots',
      category: 'Clothing',
      quantity: 22,
      price: 129,
      supplierName: 'Safety First',
      stockStatus: 'In Stock',
      popular: true,
    },
  ];

  getItems(): InventoryItem[] {
    return this.items;
  }

  getPopularItems(): InventoryItem[] {
    return this.items.filter((i) => i.popular);
  }

  addItem(input: {
    name: string;
    category: ItemCategory;
    quantity: number;
    price: number;
    supplierName: string;
    popular: boolean;
    comment?: string;
  }): { ok: true } | { ok: false; message: string } {
    const name = input.name.trim();
    const supplierName = input.supplierName.trim();
    if (!name) {
      return { ok: false, message: 'Item name is required.' };
    }
    if (!supplierName) {
      return { ok: false, message: 'Supplier name is required.' };
    }
    if (!Number.isFinite(input.quantity) || input.quantity < 0 || !Number.isInteger(input.quantity)) {
      return { ok: false, message: 'Quantity must be a whole number >= 0.' };
    }
    if (!Number.isFinite(input.price) || input.price < 0) {
      return { ok: false, message: 'Price must be a number >= 0.' };
    }
    const nextId = this.items.reduce((m, i) => Math.max(m, i.id), 0) + 1;
    const quantity = Math.floor(input.quantity);
    const item: InventoryItem = {
      id: nextId,
      name,
      category: input.category,
      quantity,
      price: input.price,
      supplierName,
      stockStatus: stockStatusFromQuantity(quantity),
      popular: input.popular,
      comment: input.comment?.trim() || undefined,
    };
    this.items.push(item);
    return { ok: true };
  }

  updateByItemName(
    lookupName: string,
    patch: {
      name?: string;
      category?: ItemCategory;
      quantity?: number;
      price?: number;
      supplierName?: string;
      popular?: boolean;
      comment?: string;
    },
  ): { ok: true } | { ok: false; message: string } {
    const key = lookupName.trim().toLowerCase();
    const idx = this.items.findIndex((i) => i.name.trim().toLowerCase() === key);
    if (idx < 0) {
      return { ok: false, message: 'No item found with that name.' };
    }
    const cur = this.items[idx];
    const name = (patch.name ?? cur.name).trim();
    const supplierName = (patch.supplierName ?? cur.supplierName).trim();
    const quantity =
      patch.quantity !== undefined ? Math.floor(patch.quantity) : cur.quantity;
    const price = patch.price !== undefined ? patch.price : cur.price;
    if (!name) {
      return { ok: false, message: 'Item name cannot be empty.' };
    }
    if (!supplierName) {
      return { ok: false, message: 'Supplier name cannot be empty.' };
    }
    if (!Number.isFinite(quantity) || quantity < 0 || !Number.isInteger(quantity)) {
      return { ok: false, message: 'Quantity must be a whole number >= 0.' };
    }
    if (!Number.isFinite(price) || price < 0) {
      return { ok: false, message: 'Price must be a number >= 0.' };
    }
    const updated: InventoryItem = {
      ...cur,
      name,
      category: patch.category ?? cur.category,
      quantity,
      price,
      supplierName,
      popular: patch.popular ?? cur.popular,
      comment:
        patch.comment !== undefined
          ? patch.comment.trim() || undefined
          : cur.comment,
      stockStatus: stockStatusFromQuantity(quantity),
    };
    this.items[idx] = updated;
    return { ok: true };
  }

  deleteByItemName(name: string): { ok: true } | { ok: false; message: string } {
    const key = name.trim().toLowerCase();
    const before = this.items.length;
    this.items = this.items.filter((i) => i.name.trim().toLowerCase() !== key);
    if (this.items.length === before) {
      return { ok: false, message: 'No item found with that name.' };
    }
    return { ok: true };
  }

  searchWithFilters(
    nameQuery: string,
    category: ItemCategory | '',
    popularOnly: boolean,
    status: StockStatus | '',
  ): InventoryItem[] {
    let list = this.items.slice();
    const q = nameQuery.trim().toLowerCase();
    if (q) {
      list = list.filter((i) => i.name.toLowerCase().includes(q));
    }
    if (category) {
      list = list.filter((i) => i.category === category);
    }
    if (popularOnly) {
      list = list.filter((i) => i.popular);
    }
    if (status) {
      list = list.filter((i) => i.stockStatus === status);
    }
    return list;
  }
}
