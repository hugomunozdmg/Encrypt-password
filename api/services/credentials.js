import bcrypt from "bcrypt"


export async function hashPassword(req, res, next) {
  const user = req.body.user;

  const userDB = await req.app.locals.db
    .collection("users")
    .findOne({ email: user.email });

  const passwordIsCorrect = await bcrypt.compare(
    user.password,
    userDB.password,
  );
  req.body.passwordIsCorrect = passwordIsCorrect
  next();
}