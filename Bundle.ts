import { PricedItem } from './PricedItem.js';

export class Bundle implements PricedItem{
    private name: string;
    private itens: { item: PricedItem; quantity: number }[] = [];

    static globalDiscount: number = 0;

    constructor(
        name: string
    ){
        this.name = name;
        this.itens = [];
    }

    public addItem(item: PricedItem, quantity: number): void{
        this.itens.push({item, quantity});
    }

    public getPrice(): number{
        let i = 0;
        let soma = 0;
        while(i<this.itens.length){
            soma += this.itens[i].item.getPrice()*this.itens[i].quantity;
            i++;
        }

        const desconto = soma*Bundle.globalDiscount;
        const total = soma-desconto;

        return total;
    }

    public static setGlobalDiscount(discount: number): void{
        if (discount>=1 || discount<0){
            Bundle.globalDiscount = 0;
        } else{
            Bundle.globalDiscount = discount;
        }
    }
}