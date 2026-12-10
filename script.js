
// FleetPro - Fleet Management System

// Sample vehicle data
let vehicles = [
    {
        id: "V001",
        number: "TN 01 AB 1234",
        model: "Tata Ace",
        status: "Active"
    },
    {
        id: "V002",
        number: "TN 02 CD 5678",
        model: "Ashok Leyland",
        status: "Active"
    },
    {
        id: "V003",
        number: "TN 03 EF 9012",
        model: "Mahindra Bolero",
        status: "Inactive"
    }
];

// Sample driver data
let drivers = [
    {
        id: "D001",
        name: "Arun",
        vehicle: "V001"
    },
    {
        id: "D002",
        name: "Kumar",
        vehicle: "V002"
    },
    {
        id: "D003",
        name: "Ravi",
        vehicle: "V003"
    }
];

// Display welcome message
console.log("Welcome to FleetPro!");
console.log("Total Vehicles:", vehicles.length);
console.log("Total Drivers:", drivers.length);
