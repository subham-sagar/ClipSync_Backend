import { UserModel } from '../models/user.model.js';
import ApiError from '../utils/ApiError.js';
import { signupSchema } from '../zodSchema/validationSchema.js';
const signUp = async (req, res, next) => {
    const validateInput = await signupSchema.safeParseAsync(req.body);
    console.log(validateInput);
    if (!validateInput.success) {
        const errors = validateInput.error?.issues.map((err) => ({
            field: err.path.join('.'),
            message: err.message,
        }));
        console.log('zodError');
        const err = new ApiError(400, 'zodError', errors);
        return res.status(400).json(err);
    }
    const { username, password } = req.body;
    // zod validation , hash the password(already done in db)
    const existedUser = await UserModel.findOne({
        username: username,
    });
    if (existedUser) {
        throw new ApiError(401, 'user already exists');
    }
    if (!existedUser) {
        await UserModel.create({
            username,
            password,
        });
    }
    res.status(200).json({
        message: 'User created successfully.',
    });
};
export default signUp;
//# sourceMappingURL=signup.middleware.js.map