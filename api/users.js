import { Router } from "express";
import bcrypt from "bcrypt";

const router = Router();

router.get("/ver-todos", async (req, res) => {
  const users = await req.app.locals.db.collection("users").find().toArray();
  res.send(users);
});

router.post("/crear-usuario", async (req, res) => {
  const newUser = req.body;
  const hashPassword = await bcrypt.hash(newUser.password, 12);
  newUser.password = hashPassword;

  //=========
  const user = await req.app.locals.db.collection("users").findOne({
    $or: [{ username: newUser.username }, { email: newUser.email }],
  });
  let response;
  if (!user) {
    response = await req.app.locals.db.collection("users").insertOne(newUser);
  } else {
    response = "user already exists";
  }
  //=========

  res.send({ data: response });
});

router.post("/login", async (req, res) => {
  const user = req.body;
  const userDB = await req.app.locals.db
    .collection("users")
    .findOne({ email: user.email });

  let response;

  const passwordIsCorrect = await bcrypt.compare(
    user.password,
    userDB.password,
  );
  if (passwordIsCorrect) {
    response = "credentials correct";
  } else {
    response = "credentials are incorrect";
  }
  res.send({ data: response });
});

export default router;
