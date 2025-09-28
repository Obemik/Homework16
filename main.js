// 1️⃣ Singleton CoffeeModule
class CoffeeModule {
    constructor() {
        if (CoffeeModule.instance) {
            return CoffeeModule.instance;
        }
        
        this.#orders = [];
        CoffeeModule.instance = this;
    }
    
    #orders;
    
    addOrder(order) {
        this.#orders.push(order);
        return `Замовлення додано: ${JSON.stringify(order)}`;
    }
    
    getOrders() {
        return [...this.#orders];
    }
    
    clearOrders() {
        this.#orders = [];
        return "Всі замовлення очищено";
    }
    
    static getInstance() {
        if (!CoffeeModule.instance) {
            CoffeeModule.instance = new CoffeeModule();
        }
        return CoffeeModule.instance;
    }
}

// 2️⃣ Декоратор логування
function logDecorator(fn) {
    return function(...args) {
        console.log(`🔍 Виклик функції: ${fn.name}`);
        console.log(`📥 Аргументи:`, args);
        
        const result = fn.apply(this, args);
        
        console.log(`📤 Результат:`, result);
        console.log(`✅ Функція ${fn.name} завершена\n`);
        
        return result;
    };
}

const coffeeModule = CoffeeModule.getInstance();
coffeeModule.addOrder = logDecorator(coffeeModule.addOrder.bind(coffeeModule));

// 3️⃣ Адаптер для старого принтера
class OldPrinter {
    printOld(text) {
        console.log(`🖨️ [СТАРИЙ ПРИНТЕР]: ${text}`);
    }
}

class PrinterAdapter {
    constructor(oldPrinter) {
        this.oldPrinter = oldPrinter;
    }
    
    print(text) {
        this.oldPrinter.printOld(text);
    }
    
    printOrders(orders) {
        this.print("=== СПИСОК ЗАМОВЛЕНЬ ===");
        if (orders.length === 0) {
            this.print("Немає замовлень");
        } else {
            orders.forEach((order, index) => {
                this.print(`${index + 1}. ${order.description || JSON.stringify(order)}`);
            });
        }
        this.print("=======================");
    }
}

// 4️⃣ Фабрика кавових напоїв
class CoffeeFactory {
    static createCoffee(type, size) {
        const coffeeModule = CoffeeModule.getInstance();
        let coffee;
        
        switch(type.toLowerCase()) {
            case 'espresso':
                coffee = {
                    type: 'espresso',
                    size: size,
                    price: size === 'small' ? 25 : 35,
                    description: `Еспресо (${size})`
                };
                break;
                
            case 'latte':
                coffee = {
                    type: 'latte',
                    size: size,
                    price: size === 'small' ? 35 : 45,
                    description: `Лате (${size})`
                };
                break;
                
            case 'cappuccino':
                coffee = {
                    type: 'cappuccino',
                    size: size,
                    price: size === 'small' ? 30 : 40,
                    description: `Капучіно (${size})`
                };
                break;
                
            default:
                coffee = {
                    type: 'americano',
                    size: size,
                    price: size === 'small' ? 20 : 30,
                    description: `Американо (${size})`
                };
        }
        
        coffeeModule.addOrder(coffee);
        return coffee;
    }
}

// 6️⃣ Опціональні декоратори для добавок
class CoffeeDecorator {
    constructor(coffee) {
        this.coffee = coffee;
    }
    
    getDescription() {
        return this.coffee.description || JSON.stringify(this.coffee);
    }
    
    getPrice() {
        return this.coffee.price || 0;
    }
}

class MilkDecorator extends CoffeeDecorator {
    getDescription() {
        return super.getDescription() + " + молоко";
    }
    
    getPrice() {
        return super.getPrice() + 5;
    }
}

class CinnamonDecorator extends CoffeeDecorator {
    getDescription() {
        return super.getDescription() + " + кориця";
    }
    
    getPrice() {
        return super.getPrice() + 3;
    }
}

class SugarDecorator extends CoffeeDecorator {
    getDescription() {
        return super.getDescription() + " + цукор";
    }
    
    getPrice() {
        return super.getPrice() + 2;
    }
}

// 🧪 Функція для створення кави з добавками
function createDecoratedCoffee(baseType, size, decorators = []) {
    const coffeeModule = CoffeeModule.getInstance();
    let coffee = CoffeeFactory.createCoffee(baseType, size);
    
    let decoratedCoffee = coffee;
    decorators.forEach(decoratorType => {
        switch(decoratorType) {
            case 'milk':
                decoratedCoffee = new MilkDecorator(decoratedCoffee);
                break;
            case 'cinnamon':
                decoratedCoffee = new CinnamonDecorator(decoratedCoffee);
                break;
            case 'sugar':
                decoratedCoffee = new SugarDecorator(decoratedCoffee);
                break;
        }
    });
    
    const orders = coffeeModule.getOrders();
    if (orders.length > 0) {
        const lastOrder = orders[orders.length - 1];
        lastOrder.description = decoratedCoffee.getDescription();
        lastOrder.price = decoratedCoffee.getPrice();
    }
    
    return decoratedCoffee;
}

// 5️⃣ Практичний приклад використання
console.log("☕ === КАВОВА ФАБРИКА РОЗПОЧИНАЄ РОБОТУ === ☕\n");

const module1 = CoffeeModule.getInstance();
const module2 = CoffeeModule.getInstance();
console.log("🔍 Перевірка Singleton:", module1 === module2 ? "✅ Працює!" : "❌ Не працює!");
console.log("");

console.log("📝 Створення замовлень:");
const espresso = CoffeeFactory.createCoffee('espresso', 'small');
const latte = CoffeeFactory.createCoffee('latte', 'large');
const cappuccino = CoffeeFactory.createCoffee('cappuccino', 'medium');

console.log("✨ Створення кави з добавками:");
const decoratedLatte = createDecoratedCoffee('latte', 'large', ['milk', 'cinnamon', 'sugar']);

console.log("📋 Всі замовлення у CoffeeModule:");
const allOrders = coffeeModule.getOrders();
allOrders.forEach((order, index) => {
    console.log(`${index + 1}. ${order.description} - ${order.price} грн`);
});

console.log("\n🖨️ Використання адаптерного принтера:");
const oldPrinter = new OldPrinter();
const printerAdapter = new PrinterAdapter(oldPrinter);
printerAdapter.printOrders(allOrders);

console.log("\n🔄 Демонстрація Singleton:");
const anotherModule = new CoffeeModule();
console.log("Замовлення в новій 'інстанції':", anotherModule.getOrders().length);

console.log("\n🧹 Очищення замовлень:");
const clearResult = coffeeModule.clearOrders();
console.log(clearResult);
console.log("Замовлення після очищення:", coffeeModule.getOrders().length);

console.log("\n☕ === КАВОВА ФАБРИКА ЗАВЕРШИЛА РОБОТУ === ☕");