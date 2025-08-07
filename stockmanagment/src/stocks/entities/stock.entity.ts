import { Product } from "src/products/entities/product.entity";
import { Restock } from "src/restocks/entities/restock.entity";
import { Sell } from "src/sells/entities/sell.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Stock {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'integer', default:0 })
    inStock: number;
    
    @Column({ type: 'float' })
    sellPrice: number;

    @Column({ type: 'integer', default:0 })
    totalBoughtQuantity: number;

    @Column({ type: 'integer', default:0 })
    totalSellQuantity: number;

    @Column({ type: 'float', default:0 })
    totalCost: number;

    @Column({ type: 'float', default:0 })
    totalSell: number;

    @Column({ type: 'float', default:0 })
    totalProfit: number;

    @Column({default: false})
    isDelete: boolean;

    @CreateDateColumn()
    createdAt: Date;

    @CreateDateColumn({nullable: true , default: null})
    deleteDate: Date;
    
    @Column({ name: 'productId', type: 'uuid' }) // Foreign key column
    productId: string;

    @ManyToOne(() => Product, product => product.stocks, { nullable: false })
    @JoinColumn({ name: 'productId', referencedColumnName: 'id'})
    product: Product;

    @OneToMany(() => Restock, restock => restock.stock) //FK
    @JoinColumn({name: 'productId'}) //สร้างcolumnแล้วตั้งชื่อ
    restocks: Restock[];

    @OneToMany(() => Sell, sell => sell.stock) //FK
    @JoinColumn({name: 'stockId'}) //สร้างcolumnแล้วตั้งชื่อ
    sells: Sell[];
}
