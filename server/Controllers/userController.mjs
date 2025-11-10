import user from '../Models/userModel.mjs'
import bcrypt from 'bcrypt'

export const signup = async (req, res) => {
    try {
        const {userName, userEmail, userPassword} = req.body;
        const emailExist = await user.findOne({userEmail: userEmail})
            if(!emailExist) {
                const newUser = new user({
                    userName: userName,
                    userEmail: userEmail,
                    userPassword: bcrypt.hashSync(userPassword, 10)
                })

                const userData = await newUser.save();
                res.status(200).send({message: 'User Registered Successfully!'})
            } else {
                res.status(404).send({message: 'Email Already Exists!'})
            }
    } catch (error) {
        res.status(404).send({ErrorMessage: error.Message})
    }
}