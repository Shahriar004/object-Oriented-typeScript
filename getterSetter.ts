class BankAccount {
    readonly userId: number;
    name: string;
   private initialBalance: number;

    constructor (userId: number, name: string, initialBalance: number){
        this.userId = userId;
        this.name = name;
        this.initialBalance = initialBalance;

    }

   set addBalance(balance: number){
   this.initialBalance = this.initialBalance + balance;
        
    }
    get getBalance(){
        return this.initialBalance;
    }

}

const myBankAccount = new BankAccount(1234, 'Shubhashis', 20000)
myBankAccount.addBalance = 15000

console.log(myBankAccount.getBalance);