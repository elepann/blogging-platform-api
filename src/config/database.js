const mysql = require('mysql2');

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "blogel"
});

// db.connect(function(error){
//     if(error) throw error;
//     console.log('db connected');
// });

//penggunaan arrow function
db.connect((err) => {
    if(err) throw err;
    console.log("db connected")
})

module.exports = db;