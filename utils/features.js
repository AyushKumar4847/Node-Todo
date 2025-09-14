import jwt from "jsonwebtoken"

const sendCookie=(user,res,statusCode=200,message)=>{
      // Generate token using new user's _id
  const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET);

  res
    .status(statusCode)
    .cookie("token", token, {
      httpOnly: true,
      maxAge: 15 * 60 * 1000,
      sameSite: process.env.NODE_ENV === "Development" ? "lax" : "none",
      secure: process.env.NODE_ENV === "Development" ? false : true,
    })
    .json({
      success: true,
      message,
      user, // optional: return new user data
    });
}
export default sendCookie;