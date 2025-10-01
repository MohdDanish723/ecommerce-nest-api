import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItemsModule } from './items/items.module';
import { CartModule } from './cart/cart.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'kingkhan',
      database: 'ecommerce_db',
      autoLoadEntities: true,
      synchronize: true, // only for dev
    }),
    ItemsModule,
    CartModule,
    UsersModule,
  ],
})
export class AppModule {}
