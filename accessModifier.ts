class BankAccount {
    readonly userId: number;
    name: string;
   private initialBalance: number;

    constructor (userId: number, name: string, initialBalance: number){
        this.userId = userId;
        this.name = name;
        this.initialBalance = initialBalance;

    }

    addBalance(balance: number){
        const finalBalance = this.initialBalance + balance;
        return console.log (finalBalance);
    }

}

const myBankAccount = new BankAccount(1234, 'Shubhashis', 20000)
myBankAccount.addBalance(5000);
