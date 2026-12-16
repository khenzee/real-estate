import User from "../models/user.model.js"
import hashPassword from "../utils/hashpass.js";
import generatetoken from "../utils/jwtgen.js";

export const register = async (req, res) => {
  // extract the details from the request body
  const { name, email, password, phone, role } = req.body;

  // confirm if the required fields are NOT filled
  if (!name || !email || !password || !role) {
    return res
      .status(400)
      .json({
        success: false,
        message: "provide the requires fields: name, email, password, role ",
      });
  }

  // check if the user exist using the email
  const existingUser = await User.findOne({email: email})

  if(existingUser){
    return res.status(409).json({success: false, message: "user already exist with this email." })
  }

  const hashedPassword = await hashPassword(password)
    
  //create the user account
  const user = await User.create({
    name: name,
    email: email,
    role: role,
    password: hashedPassword,
    phone: phone? phone : ""
  })

  return res.status(201).json({success: true, message: "account created successfully", data: user})
};


export const login = async (req, res) => {
  const { email, password } = req.body;
  // confirm if the required fields are NOT filled
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "invalid credentials",
    });
  }

  const existingUser = await User.findOne({email: email}).select("+password")
   if (!existingUser) {
     return res
       .status(404)
       .json({
         success: false,
         message: "user not found: user does not exit",
       });
   }

   const correctPassword = await bcrypt.compare(password, existingUser.password)
    if (!correctPassword) {
      return res
        .status(401)
        .json({
          success: false,
          message: "incorrect password",
        });
    }

    const token = generatetoken(existingUser._id)

    return res.status(200).json({
        success: true,
        messa: "login successful",
        token,
        existingUser
    })


};