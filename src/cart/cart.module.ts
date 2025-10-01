import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cart } from './cart.entity';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { User } from '../users/user.entity';
import { Item } from 'src/items/items.entity';
import { CartItem } from './cart-items.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Cart, CartItem, Item, User])],
  providers: [CartService],
  controllers: [CartController],
  exports: [CartService],
})
export class CartModule {}
