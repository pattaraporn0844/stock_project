import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ProductsService } from './products/products.service';
import { StocksService } from './stocks/stocks.service';
import { RestocksService } from './restocks/restocks.service';
import { SellsService } from './sells/sells.service';

export async function generateSampleData() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const productService = app.get(ProductsService);
  const stockService = app.get(StocksService);
  const restockService = app.get(RestocksService);
  const sellService = app.get(SellsService);

  try {
    // Insert sample product 1
    await productService.create({ name: 'Product 1', cost: 10 });
    console.log('Sample product 1 inserted successfully.');
  } catch (error) {
    console.error('Error inserting sample product 1:', error);
  }

  try {
    // Insert sample product 2
    await productService.create({ name: 'Product 2', cost: 20 });
    console.log('Sample product 2 inserted successfully.');
  } catch (error) {
    console.error('Error inserting sample product 2:', error);
  }

  try {
    // Insert sample product 3
    await productService.create({ name: 'Product 3', cost: 15 });
    console.log('Sample product 3 inserted successfully.');
  } catch (error) {
    console.error('Error inserting sample product 3:', error);
  }

  try {
    // Insert sample product 4
    await productService.create({ name: 'Product 4', cost: 20.5 });
    console.log('Sample product 4 inserted successfully.');
  } catch (error) {
    console.error('Error inserting sample product 4:', error);
  }

  try {
    // Insert sample stock 1
    const prodId = await productService.findByName('Product 1');
    await stockService.create({ sellPrice: 20, productId: prodId.id });
    const stockId = await stockService.findByProductId(prodId.id);
    // onetime only add restock and sell
    await restockService.create({
      quantity: 200,
      productId: prodId.id,
      stockId: stockId.id,
    });
    await sellService.create({
      quantity: 120,
      productId: prodId.id,
      stockId: stockId.id,
    });
    console.log('Sample stock 1 inserted successfully.');
  } catch (error) {
    console.error('Error inserting sample stock 1:', error);
  }

  try {
    // Insert sample stock 2
    const prodId = await productService.findByName('Product 2');
    await stockService.create({ sellPrice: 40, productId: prodId.id });
    const stockId = await stockService.findByProductId(prodId.id);
    // onetime only add restock and sell
    await restockService.create({
      quantity: 200,
      productId: prodId.id,
      stockId: stockId.id,
    });
    await sellService.create({
      quantity: 120,
      productId: prodId.id,
      stockId: stockId.id,
    });
    console.log('Sample stock 2 inserted successfully.');
  } catch (error) {
    console.error('Error inserting sample stock 2:', error);
  }

  try {
    // Insert sample stock 3
    const prodId = await productService.findByName('Product 3');
    await stockService.create({ sellPrice: 30, productId: prodId.id });
    const stockId = await stockService.findByProductId(prodId.id);
    // onetime only add restock and sell
    await restockService.create({
      quantity: 200,
      productId: prodId.id,
      stockId: stockId.id,
    });
    await sellService.create({
      quantity: 120,
      productId: prodId.id,
      stockId: stockId.id,
    });
    console.log('Sample stock 3 inserted successfully.');
  } catch (error) {
    console.error('Error inserting sample stock 3:', error);
  }

  try {
    // Insert sample stock 4
    const prodId = await productService.findByName('Product 4');
    await stockService.create({ sellPrice: 50, productId: prodId.id });
    const stockId = await stockService.findByProductId(prodId.id);
    // onetime only add restock and sell
    await restockService.create({
      quantity: 200,
      productId: prodId.id,
      stockId: stockId.id,
    });
    await sellService.create({
      quantity: 120,
      productId: prodId.id,
      stockId: stockId.id,
    });
    console.log('Sample stock 4 inserted successfully.');
  } catch (error) {
    console.error('Error inserting sample stock 4:', error);
  }

  await app.close();
}
