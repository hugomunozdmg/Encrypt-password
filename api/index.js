import e from "express";
import cors from "cors";
import { MongoClient } from "mongodb";
import bcrypt from "bcrypt";
import users from "./users.js";
import contacts from "./contact.js";

const app = e();

const port = process.env.PORT || 3000;


function hola(req, res, next){
    console.log("hola")
    next()

}

app.listen(port);
app.use(e.urlencoded({ extended: false }));
app.use(e.json());
app.use(cors());
app.use(hola)

app.use("/usuarios", users);
app.use("/contactos", contacts);

const uri = "mongodb://admin:admin123@127.0.0.1:27017";

const client = await MongoClient.connect(uri);
app.locals.db = client.db("store");

app.get("", (req, res) => {
  res.send("mi store api");
});
