// class Employee {
//     constructor(name, position, salary) {
//         this.name = name;
//         this.position = position;
//         this.salary = salary;
//     }
// }

// class EmpTable {
//     constructor(employees) {
//         this.employees = employees;
//     }

//     getHtml() {
//         let html = `<table border="1"><tr>
//         <th>Name</th>
//         <th>Position</th>
//         <th>Salary</th>
//         </tr>`;

//         this.employees.forEach(employee => {
//             html += `<tr>
//                 <th>${employee.name}</th>
//                 <th>${employee.position}</th>
//                 <th>${employee.salary}</th>
//             </tr>`;
//         });

//         html += `</table>`;
//         return html;
//     }
// }

// const employees = [
//     new Employee("Іван Петренко", "Менеджер", 25000),
//     new Employee("Олена Коваль", "Касир", 18000),
//     new Employee("Максим Бондар", "Аналітик", 32000),
//     new Employee("Марія Шевченко", "Оператор", 20000)
// ];

// const bankTable = new EmpTable(employees);
// document.body.innerHTML = bankTable.getHtml();


//=============================2=======================
//=============================2=======================
//=============================2=======================

// class StyleEmpTable extends EmpTable{
//     constructor(employees){
//         super(employees);
//     }

//     getStyles(){
//         return `<style>
//             table {
//                 border-collapse: collapse;
//                 width: 80%;
//                 margin: 20px auto;
//                 font-family: Arial, sans-serif;
//             }

//             th, td {
//                 border: 1px solid black;
//                 padding: 10px;
//                 text-align: center;
//             }

//             th {
//                 background-color: #4c6baf;
//                 color: white;
//             }
//         </style>
//         `;
//     }

//     getHtml(){
//         return this.getStyles() + super.getHtml();
//     }
// }

// const table = new StyleEmpTable(employees);
// document.body.innerHTML = table.getHtml();



//=============================COFFEE=======================
class Machine {
    constructor() {
        this.enabled = false;
    }

    enable() {
        this.enabled = true;
        console.log("Machine turned on");
    }
    disable() {
        this.enabled = false;
        console.log("Machine turned off");
    }
}


class CoffeeMachine extends Machine {
    constructor(power, capacity) {
        super();
        this.waterAmount = 0;
        this._power = power;
        this.capacity = capacity;
        this.timer = null;
    }

    getBoilTime() {
        console.log(this.waterAmount * 4200 * 80 / this.power);
    }

    onReady() {
        alert('Coffee is ready!');
    }

    run() {
        if (this.enabled) {
            this.timer = setTimeout(() => {
                this.onReady();
            }, this.getBoilTime());
        }
    }

    stop() {
        clearTimeout(this.timer);
        console.log("boiling stopped");
    }

    setWaterAmount(amount) {
        if (amount < 0) {
            console.log("error");
            return;
        }
        if (amount > this.capacity) {
            console.log("error");
            return;
        }

        alert(this.waterAmount = amount);
        
    }

    getWaterAmount() {
        return this.waterAmount;
    }

    get power() {
        return this._power;
    }

    getCapacity(){
        return this.capacity;
    }
}


const coffee = new CoffeeMachine(1500, 2);
coffee.enable();
coffee.setWaterAmount(1.5);
console.log("Water", coffee.getWaterAmount());
console.log("Power", coffee.power);

coffee.run();