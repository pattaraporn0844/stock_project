import { Product } from 'src/products/entities/product.entity';
import { Stock } from 'src/stocks/entities/stock.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'restock' })
export class Restock {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'integer' })
  quantity: number;

  @Column({ type: 'float' })
  boughtPrice: number;

  @CreateDateColumn()
  date: Date;

  @Column({ name: 'productId', type: 'uuid' })
  productId: string;

  @ManyToOne(() => Product, (product) => product.restocks) // FK
  @JoinColumn({ name: 'productId' }) // สร้าง column แล้วตั้งชื่อ
  product: Product;

  @Column({ name: 'stockId', type: 'uuid' })
  stockId: string;

  @ManyToOne(() => Stock, (stock) => stock.restocks) // FK
  @JoinColumn({ name: 'stockId' }) // สร้าง column แล้วตั้งชื่อ
  stock: Stock;
}
