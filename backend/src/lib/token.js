import jwt from "jsonwebtoken";

export const tokenGeneration = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000, 
    httpOnly: true, 
    sameSite: "lax", 
    secure: false, 
  });

  console.log("Cookie generated and set for user:", userId);
  return token;
};