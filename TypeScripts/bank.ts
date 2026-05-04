class BankAccount {
  accountName: string;
  accountNumber: string;
  balance: number;

  constructor(name: string, number: string, balance: number) {
    this.accountName = name;
    this.accountNumber = number;
    this.balance = balance;
  }

  deposit(amount: number): void {
    this.balance += amount;
    console.log("Deposited:", amount);
    console.log("Updated Balance:", this.balance);
  }

  withdraw(amount: number): void {
    if (amount > this.balance) {
      console.log("Insufficient balance");
    } else {
      this.balance -= amount;
      console.log("Withdrawn:", amount);
      console.log("Updated Balance:", this.balance);
    }
  }

  display(): void {
    console.log("Account Name:", this.accountName);
    console.log("Account Number:", this.accountNumber);
    console.log("Current Balance:", this.balance);
  }
}


let account = new BankAccount("Vivek", "123456789", 10000);

console.log("----- Initial Account Details -----");
account.display();

console.log("\n----- Deposit Operation -----");
account.deposit(2000);

console.log("\n----- Withdraw Operation -----");
account.withdraw(5000);

console.log("\n----- Final Account Details -----");
account.display();