//const employees = [
    //{
    //name: 'Fulan',
    //email: 'fulan@dicoding.com',
    //joinYear: 2020,
    //},
//];

//function addEmployee(name, email, joinYear) {
   //* @TODO
   //* lengkapi fungsi ini agar dapat menambahkan objek employee baru
   //* berdasarkan nilai argumen fungsi dan simpan ke dalam array `employees`
   //*/
//}


const employees = [
  {
    name: 'Fulan',
    email: 'fulan@dicoding.com',
    joinYear: 2020,
  },
];

function addEmployee(name, email, joinYear) {
  const employee = { name, email, joinYear };
  employees.push(employee);
}

addEmployee('Budi', 'budi@dicoding.com', 2023);
console.log(employees);


const karyawan = [ 
    {
    nama: "muhammad",
    umur: 21,
    mimpi: "rich dad",
    } 
];

function tambahKaryawan(nama, umur, mimpi) {
    const karyawanBaru = {nama, umur, mimpi};
    karyawan.push(karyawanBaru);
}

tambahKaryawan("ahmad", 22, "rich mom");
console.log(karyawan);