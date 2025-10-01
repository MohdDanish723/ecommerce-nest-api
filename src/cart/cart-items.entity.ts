import { Entity, PrimaryGeneratedColumn, ManyToOne, Column } from 'typeorm';
import { Cart } from './cart.entity';
import { Item } from 'src/items/items.entity';

@Entity('cart_items')
export class CartItem {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Cart, cart => cart.items, { onDelete: 'CASCADE' })
  cart: Cart;

  @ManyToOne(() => Item, item => item.cartItems, { eager: true })
  item: Item;

  @Column({ type: 'int', default: 1 })
  quantity: number;

  @Column({ type: 'double precision', nullable: true })
  priceAtTime?: number;
}
