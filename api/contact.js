import { Router } from "express";
import { hashPassword } from "./services/credentials.js";

const router = Router();
router.use(hashPassword)


router.post("/registrar", async (req, res) => {
  const user = req.body.user;
  const contact = req.body.contact;
  let response;

  if (req.body.passwordIsCorrect) {
    response = await req.app.locals.db.collection("contact").insertOne({
      user1: user.email,
      user2: contact.email,
    });
  } else {
    response = "credentials are incorrect";
  }

  res.send({ data: response });
});


router.post("/eliminar", async (req, res) => {
  const user = req.body.user;
  const contact = req.body.contact;
  let response;

  if (req.body.passwordIsCorrect) {
    response = await req.app.locals.db.collection("contact").deleteOne({
      user1: user.email,
      user2: contact.email,
    });
  } else {
    response = "credentials are incorrect";
  }

  res.send({ data: response });
});


export default router;
