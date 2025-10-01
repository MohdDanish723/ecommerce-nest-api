import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from './cart.entity';
import { User } from '../users/user.entity';
import { CartItem } from './cart-items.entity';
import { Item } from 'src/items/items.entity';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart) private cartRepo: Repository<Cart>,
    @InjectRepository(CartItem) private cartItemRepo: Repository<CartItem>,
    @InjectRepository(Item) private itemRepo: Repository<Item>,
    @InjectRepository(User) private userRepo: Repository<User>,
  ) {}

  private async getOrCreateCartForUser(userId: string): Promise<Cart> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    let cart = await this.cartRepo.findOne({ where: { user: { id: userId } } });
    if (!cart) {
      cart = this.cartRepo.create({ user, items: [] });
      cart = await this.cartRepo.save(cart);
    }
    return cart;
  }

  async addToCart(userId: string, itemId: number, quantity: number) {
    const cart = await this.getOrCreateCartForUser(userId);
    const item = await this.itemRepo.findOne({ where: { id: itemId } });
    if (!item) throw new NotFoundException('Item not found');

    const existing = cart.items?.find(ci => ci.item.id === item.id);
    if (existing) {
      existing.quantity += quantity;
      return this.cartItemRepo.save(existing);
    }

    const cartItem = this.cartItemRepo.create({
      cart,
      item,
      quantity,
      priceAtTime: item.price,
    });
    return this.cartItemRepo.save(cartItem);
  }

  async getCartByUser(userId: string) {
    const cart = await this.cartRepo.findOne({ where: { user: { id: userId } } });
    if (!cart) return { userId, items: [] };
    return cart;
  }
}
