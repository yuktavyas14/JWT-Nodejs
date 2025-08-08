const express= require("express");
const mysql= require("mysql");


const connection= mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"root",
    database:"users"
})

connection.connect((error)=>{
    if(error){
        console.log("DataBase not connect");
    }
    else{
        console.log("Database connect");
    }
})

module.exports=connection;

