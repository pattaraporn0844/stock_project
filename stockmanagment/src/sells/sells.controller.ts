import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { SellsService } from './sells.service';
import { CreateSellDto } from './dto/create-sell.dto';
import { UpdateSellDto } from './dto/update-sell.dto';
import { JoiValidationPipe } from 'src/pipe/joi-validator-pipe';
import { sellValidation } from './dto/validate-sell.dto';

@Controller('sells')
export class SellsController {
  constructor(private readonly sellsService: SellsService) {}

  @Post()
  async create(
    @Body(new JoiValidationPipe(sellValidation)) createSellDto: CreateSellDto,
  ) {
    await this.sellsService.create(createSellDto);
    return {
      status: 200,
      message: 'Sell was successfully.',
    };
  }

  @Get()
  async findAll() {
    const sells = await this.sellsService.findAll();
    const formattedSells = await this.sellsService.formatSellsData(sells);
    return {
      status: 200,
      data: formattedSells,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const sell = await this.sellsService.findOne(id);
    const formatSell = await this.sellsService.findProductList(
      sell.productId,
      sell.quantity,
      sell.sellPrice,
      sell.date,
    );
    return {
      status: 200,
      data: {
        product: formatSell,
        stock: {
          id: sell.stockId,
        }
      }  
    };
  }
  /*
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSellDto: UpdateSellDto) {
    return this.sellsService.update(id, updateSellDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sellsService.remove(id);
  }*/
}
