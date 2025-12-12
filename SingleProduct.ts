import { PricedItem } from './PricedItem.js';

export class SingleProduct implements PricedItem{
    private name: string;
    private basePrice: number;
    
    constructor(
        name: string, basePrice: number
    ){
        this.name = name;
        this.basePrice = basePrice;
    }

    public getPrice(): number {
        return this.basePrice;
    } 
}