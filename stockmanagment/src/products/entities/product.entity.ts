import { Restock } from 'src/restocks/entities/restock.entity';
import { Sell } from 'src/sells/entities/sell.entity';
import { Stock } from 'src/stocks/entities/stock.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;

  @Column({ type: 'float' })
  cost: number;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ default: false })
  isDelete: boolean;

  @CreateDateColumn({ nullable: true, default: null })
  deleteDate: Date;

  @OneToMany(() => Stock, (stock) => stock.product, { nullable: true })
  @JoinTable()
  stocks: Stock[];

  @OneToMany(() => Restock, (restock) => restock.product) //FK
  @JoinColumn({ name: 'productId' }) //สร้างcolumnแล้วตั้งชื่อ
  restocks: Restock[];

  @OneToMany(() => Sell, (sell) => sell.product) //FK
  @JoinColumn({ name: 'stockId' }) //สร้างcolumnแล้วตั้งชื่อ
  sells: Sell[];
}
