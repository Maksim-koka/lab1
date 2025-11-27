"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// icecream.ts
const promptSync = require("prompt-sync");
const prompt = promptSync();
function calculateIceCreamPrice() {
    const size = prompt("Choose size (small / large): ").toLowerCase();
    let price = 0;
    if (size === "small") {
        price += 10;
    }
    else if (size === "large") {
        price += 25;
    }
    else {
        console.log("Invalid size!");
        return;
    }
    const fillingsInput = prompt("Enter toppings separated by comma (chocolate, caramel, berries): ");
    const fillings = fillingsInput
        .toLowerCase()
        .split(",")
        .map((f) => f.trim());
    if (fillings.length < 1) {
        console.log("At least one topping is required!");
        return;
    }
    fillings.forEach((f) => {
        if (f === "chocolate")
            price += 5;
        else if (f === "caramel")
            price += 6;
        else if (f === "berries")
            price += 10;
    });
    const marshmallow = prompt("Add marshmallow? (yes/no): ").toLowerCase();
    if (marshmallow === "yes")
        price += 5;
    console.log(`\nTotal ice cream price: ${price} UAH`);
}
calculateIceCreamPrice();
//# sourceMappingURL=icecream.js.map