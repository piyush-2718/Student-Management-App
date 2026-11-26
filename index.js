const { faker } = require('@faker-js/faker');
const mysql = require("mysql2");
const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
  
const app = express();

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'delta_app',
    password: 'Mysql@123'
});

let getRandomUser = () => {
    return [
        faker.string.uuid(),
        faker.internet.username(),
        faker.internet.email(),
        faker.internet.password()
    ];
}


// let q = "show tables";
let q = "INSERT INTO user (id, username, email, password) VALUES ?";

// let data = [];

// for (let i = 0; i < 100; i++) {
//     data.push(getRandomUser());
// }

app.get("/", (req, res) => {
    let q = `SELECT COUNT(*) FROM user`;
    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            let count = result[0]["COUNT(*)"];
            res.render("home.ejs", { count });
        });
    } catch (err) {
        console.log(err);
        res.send("Some error occurred");
    }
});

app.get("/user/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/user", (req, res) => {
    let { username, email, password } = req.body;

    let id = faker.string.uuid();

    let q = `INSERT INTO user (id, username, email, password)
             VALUES (?, ?, ?, ?)`;

    connection.query(q, [id, username, email, password], (err, result) => {
        if (err) {
            console.log(err);
            return res.send("Error inserting user");
        }

        res.redirect("/user");
    });
});

app.get("/user", (req, res) => {
    let q = `SELECT * FROM user`;
    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            res.render("showuser.ejs", { result });
        });
    } catch (err) {
        console.log(err);
        res.send("Some error occurred");
    }
});

/// edit route
app.get("/user/:id/edit", (req, res) => {
    let { id } = req.params;
    let q = `SELECT * FROM user WHERE id='${id}'`;
    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            let user = result[0];
            res.render("edit.ejs", { user });
        });
    } catch (err) {
        console.log(err);
        res.send("Some error in DB");
    }
});

// update route
app.patch("/user/:id",(req,res)=>{
    let { id } = req.params;
    let {password : fromPassword, username : newusername}= req.body;
    let q = `SELECT * FROM user WHERE id='${id}'`;
    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            let user = result[0];
            if(fromPassword!= user.password){
                res.send("wrong pass");
            }else{
                let q2= `UPDATE user SET username ='${newusername}' WHERE id ='${id}'`;
                connection.query(q2,(err,result)=>{
                    if(err) throw err;
                    res.redirect("/user");
                })
            }
            
        });
    } catch (err) {
        console.log(err);
        res.send("Some error in DB");
    }
})

app.delete("/user/:id", (req, res) => {
    let { id } = req.params;
    let q = `DELETE FROM user WHERE id = ?`;
    connection.query(q, [id], (err, result) => {
        if (err) {
            console.log(err);
            return res.send("Error deleting user");
        }
        if (result.affectedRows === 0) {
            return res.send("User not found");
        }
        res.redirect("/user");
    });

});


app.listen(8080, () => {
    console.log("Server is running on port 8080");
});  