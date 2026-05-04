var BankAccount = /** @class */ (function () {
    function BankAccount(name, number, balance) {
        this.accountName = name;
        this.accountNumber = number;
        this.balance = balance;
    }
    BankAccount.prototype.deposit = function (amount) {
        this.balance += amount;
        console.log("Deposited:", amount);
        console.log("Updated Balance:", this.balance);
    };
    BankAccount.prototype.withdraw = function (amount) {
        if (amount > this.balance) {
            console.log("Insufficient balance");
        }
        else {
            this.balance -= amount;
            console.log("Withdrawn:", amount);
            console.log("Updated Balance:", this.balance);
        }
    };
    BankAccount.prototype.display = function () {
        console.log("Account Name:", this.accountName);
        console.log("Account Number:", this.accountNumber);
        console.log("Current Balance:", this.balance);
    };
    return BankAccount;
}());
var account = new BankAccount("Vivek", "123456789", 10000);
console.log("----- Initial Account Details -----");
account.display();
console.log("\n----- Deposit Operation -----");
account.deposit(2000);
console.log("\n----- Withdraw Operation -----");
account.withdraw(5000);
console.log("\n----- Final Account Details -----");
account.display();
