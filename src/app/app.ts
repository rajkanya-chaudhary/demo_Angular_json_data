import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule} from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { User } from './services/user';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('demo_angular');
//   name = '';
//   age:number | null = null;
//   // displayData = '';
  
//   displayName = '';
//   displayAge = '';
  
//   // saveData()
//   // {
//   //   // console.log(this.name,this.age)
//   //   this.displayData = "Name: " + this.name + ", Age: " + this.age;  // same line me print krega 

//   // }
//    // alg alg line ke liy 

// saveData() {
//   this.displayName = this.name;
//   this.displayAge = String(this.age);

// }

// dusra project 
  //  employee = {
  //   name: '',
  //   age: null as number | null,
  //   address: '',
  //   pincode: null as number | null,
  //   empId: '',
  //   location: ''
  // };
  // employeeData: any = {};
  // saveEmployee()
  // {
    // console.log(this.employee.name,this.employee.age,this.employee.address,this.employee.pincode,this.employee.empId,this.employee.location);
      // this.employeeData = { ...this.employee };
  //     this.employeeData = {
  //   name: this.employee.name,
  //   age: this.employee.age,
  //   address: this.employee.address,
  //   pincode: this.employee.pincode,
  //   empId: this.employee.empId,
  //   location: this.employee.location
  // };



  // }

  // tisra 
//   employee = {
//   name: '',
//   age: null as number | null,
//   address: '',
//   pincode: null as number | null,
//   empId: '',
//   location: ''
// };

// employees: any[] = [];   // 👈 list
// editIndex: number | null = null;

// saveEmployee() {
//   if (this.editIndex === null) {
//     // ADD
//     this.employees.push({ ...this.employee });
//   } else {
//     // UPDATE
//     this.employees[this.editIndex] = { ...this.employee };
//     this.editIndex = null;
//   }

//   this.resetForm();
// }

// editEmployee(index: number) {
//   this.employee = { ...this.employees[index] };
//   this.editIndex = index;
// }

// deleteEmployee(index: number) {
//   this.employees.splice(index, 1);
// }

// resetForm() {
//   this.employee = {
//     name: '',
//     age: null,
//     address: '',
//     pincode: null,
//     empId: '',
//     location: ''
//   };
// }

// one data store krne ke liy hai 

//  name = '';
// age: number | null = null;
// location = '';
// // displayData = '';

// isSaved = false;   // 👈 track karega data saved hai ya nahi

// saveData() {
//   this.displayData = "Name: " + this.name + ", Age: " + this.age + ",Location:" + this.location;
//   this.isSaved = true;
// }

// // UPDATE = same form se hi hota hai
// updateData() {
//   this.displayData = "Name: " + this.name + ", Age: " + this.age + ",Location:" + this.location;
// }

// // DELETE
// deleteData() {
//   this.name = '';
//   this.age = null;
//   this.location = '';
//   this.displayData = '';
//   this.isSaved = false;
// }
// multiple data store krne ke liy 
// name = '';
// age:number | null = null;
// location = '';
// dataList: any[] = [];
// isSaved = false;
// saveData()
// {
//   const obj = {
//     name:this.name,
//     age:this.age,
//     location:this.location
//   };
//   this.dataList.push(obj);
//   this.isSaved = true;

//   this.name = '';
//   this.age = null;
//   this.location = '';
// } 
// // UPDATE (last record update example)
// updateData() {
//   if (this.dataList.length > 0) {
//     const lastIndex = this.dataList.length - 1;
//     this.dataList[lastIndex] = {
//       name: this.name,
//       age: this.age,
//       location: this.location
//     };
//   }
// }
// // DELETE (last record delete example)
// deleteData() {
//   this.dataList.pop();
//   this.isSaved = this.dataList.length > 0;
// }
// ab json server me data store krna hai 
  name = '';
  age: number | null = null;
  location = '';

  dataList: any[] = [];
  selectedId: number | null = null;

  constructor(private userService: User) {}

  ngOnInit() {
    this.loadData();
  }

  // 🔹 READ
  loadData() {
    this.userService.getUsers().subscribe(res => {
      this.dataList = res;
    });
  }

  // 🔹 CREATE
  saveData() {
    const obj = {
      name: this.name,
      age: this.age,
      location: this.location
    };

    this.userService.addUser(obj).subscribe(() => {
      this.loadData();
      this.clearForm();
    });
  }

  // 🔹 SELECT DATA FOR UPDATE
  editData(item: any) {
    this.selectedId = item.id;
    this.name = item.name;
    this.age = item.age;
    this.location = item.location;
  }

  // 🔹 UPDATE
  updateData() {
    if (this.selectedId !== null) {
      const obj = {
        name: this.name,
        age: this.age,
        location: this.location
      };

      this.userService.updateUser(this.selectedId, obj).subscribe(() => {
        this.loadData();
        this.clearForm();
      });
    }
  }

  // 🔹 DELETE
  deleteData(id: number) {
    this.userService.deleteUser(id).subscribe(() => {
      this.loadData();
    });
  }

  clearForm() {
    this.name = '';
    this.age = null;
    this.location = '';
    this.selectedId = null;
  }
}


 
