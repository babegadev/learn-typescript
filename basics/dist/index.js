"use strict";
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
let sale = 123456789;
let course = "TypeScript";
let is_published = true;
let level;
let nums = [1, 2, 3];
let nums_implicit = [1, 2, 3];
let bad_nums = [];
let user = [1, "Alang Babega"];
user.push(1);
var Size;
(function (Size) {
    Size[Size["Small"] = 1] = "Small";
    Size[Size["Medium"] = 2] = "Medium";
    Size[Size["Large"] = 3] = "Large";
})(Size || (Size = {}));
let mySize = Size.Medium;
function calculateTax(income, taxYear = 2022) {
    if (taxYear < 2025)
        return income * 1.2;
    return income * 1.3;
}
calculateTax(10000);
let employee = {
    id: 1,
    name: "Mosh",
    retire: (date) => {
        console.log(date);
    },
};
employee.name = "Moshi";
employee.retire(new Date());
let another_employee = {
    id: 2,
    name: "Hamed",
    phone: 332023332,
    retire: (date) => {
        console.log(date);
    },
};
function kgToLbs(weight) {
    if (typeof weight == "number")
        return weight * 2.2;
    else
        return parseInt(weight) * 2.2;
}
kgToLbs(10);
console.log(kgToLbs("55kgs"));
let textBox = {
    drag: () => { },
    resize: () => { },
};
let quantity = 50;
function getCustomer(id) {
    return id == 0 ? null : { birthday: new Date() };
}
console.log((_b = (_a = getCustomer(1)) === null || _a === void 0 ? void 0 : _a.birthday) === null || _b === void 0 ? void 0 : _b.getFullYear());
let arr = [1, 2, 3, 4, 5];
console.log(arr === null || arr === void 0 ? void 0 : arr[8]);
//# sourceMappingURL=index.js.map