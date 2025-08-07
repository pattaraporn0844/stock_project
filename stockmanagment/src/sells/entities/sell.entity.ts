import { Product } from "src/products/entities/product.entity";
import { Stock } from "src/stocks/entities/stock.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: 'sell'})
export class Sell {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'integer' })
    quantity: number;

    @Column({ type: 'float' })
    sellPrice: number;

    @CreateDateColumn()
    date: Date;

    @Column({default: false})
    isDelete: boolean;

    @CreateDateColumn({ type: 'date' , nullable:true ,default:null})
    deleteDate: Date;

    @Column({name: 'productId', type: 'uuid', nullable:true})
    productId: string;

    @ManyToOne(() => Product, product => product.sells,{ onDelete: 'SET NULL' }) //FK
    @JoinColumn({name: 'productId'}) //สร้างcolumnแล้วตั้งชื่อ
    product: Product;

    @Column({name: 'stockId', type: 'uuid', nullable:true})
    stockId: string;

    @ManyToOne(() => Stock, stock => stock.sells,{ onDelete: 'SET NULL' }) //FK
    @JoinColumn({name: 'stockId'}) //สร้างcolumnแล้วตั้งชื่อ
    stock: Stock;
}
