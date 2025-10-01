import { IsString, IsNumber, Min } from 'class-validator';

export class AddToCartDto {
  @IsString()
  userId: string;

  @IsNumber()
  itemId: number;

  @IsNumber()
  @Min(1)
  quantity: number;
}
