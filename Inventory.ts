import { PricedItem } from './PricedItem';
import { SingleProduct } from './SingleProduct';
import { Bundle } from './Bundle';

class Inventory<T extends PricedItem>{
    private estoque: Map<T, number> = new Map;

    getQuantity(item: T): number{
        return this.estoque.get(item)||0;
    }

    add(item: T, quantity: number){
        const qtdAtual = this.getQuantity(item);
        const newQtd = qtdAtual+quantity;
        this.estoque.set(item, newQtd);
    }
    
    remove(item: T, quantity: number){
        const qtdAtual = this.getQuantity(item);

        if(quantity>=qtdAtual){
            this.estoque.delete(item);
            console.log('Quantidade zerada ou acima do que há em estoque. Item excluído.');
        } else{
            const newQtd = qtdAtual-quantity;
            this.estoque.set(item, newQtd);
        }
    }

    listItems(): { item: T; quantity: number }[] {
        const Inventario: { item: T; quantity: number }[] = [];

        this.estoque.forEach((quantity, item) => { 
            Inventario.push({ item: item, quantity: quantity });
        });

        return Inventario;
    }

    getTotalValue(): number{
        let soma = 0;
        this.estoque.forEach(function(quantity, item){ 
            let subtotal = item.getPrice()*quantity;
            soma += subtotal;
        })

        return soma;
    }
}

const InventarioMisto = new Inventory<PricedItem>();
const InventarioBundle = new Inventory<Bundle>();
const InventarioProduto = new Inventory<SingleProduct>();

let SP1 = new SingleProduct('Tarot Deck Adventure Time', 29.00);
let SP2 = new SingleProduct('Tarot Deck Magical Cats', 89.24);
let SP3 = new SingleProduct('Tarot Deck Astros de Marselha', 54.90);

let Preco1 = SP1.getPrice();
let Preco2 = SP2.getPrice();
let Preco3 = SP3.getPrice();

console.log('========= Preços: Produtos =========')
console.log('Produto 1: R$'+Preco1);
console.log('Produto 2: R$'+Preco2);
console.log('Produto 3: R$'+Preco3);
console.log();

let B1 = new Bundle('5690350051064');
let B2 = new Bundle('07896512929969');
let B3 = new Bundle('7899790280418');

let desc1 = 0.89;
let desc2 = 0;
let desc3 = 0.05;

B1.addItem(SP1, 17);
B1.addItem(SP3, 15);
Bundle.setGlobalDiscount(desc1);
let Preco4 = B1.getPrice();

B2.addItem(B1, 2);
Bundle.setGlobalDiscount(desc2);
let Preco5 = B2.getPrice();

B3.addItem(SP2, 6);
Bundle.setGlobalDiscount(desc3);
let Preco6 = B3.getPrice();

console.log('========= Preços: Pacotes =========')
console.log('Pacote 1: R$'+Preco4);
console.log('Pacote 2: R$'+Preco5);
console.log('Pacote 3: R$'+Preco6);
console.log();

InventarioProduto.add(SP1, 5);
InventarioProduto.add(SP2, 2);
InventarioProduto.remove(SP1, 17);
let Preco7 = InventarioProduto.getTotalValue();

InventarioMisto.add(SP3, 1);
InventarioMisto.add(B1, 3);
InventarioMisto.remove(B1, 1);
let Array = InventarioMisto.listItems();
let Preco8 = InventarioMisto.getTotalValue();

InventarioBundle.add(B2, 4);
InventarioBundle.add(B3, 6);
let Preco9 = InventarioBundle.getTotalValue();

console.log('========= Preços: Inventarios =========')
console.log('Inventario de Produtos: R$'+Preco7);
console.log('Inventario Misto: R$'+Preco8);
console.log('Inventario de Pacotes: R$'+Preco9);
console.log();

//npx ts-node Inventory.ts