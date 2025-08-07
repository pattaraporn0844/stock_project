import { PartialType } from '@nestjs/mapped-types';
import { CreateStockDto } from './create-stock.dto';

export class UpdateStockDto extends PartialType(CreateStockDto) {
    inStock: number;
    totalBoughtQuantity: number;
    totalSellQuantity:number;
    totalCost: number;
    totalSell: number;
}
