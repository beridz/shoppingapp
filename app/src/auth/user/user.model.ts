import mongoose from 'mongoose';
import { AuthenticationService, type UserModel, type UserDoc} from '@shoppingapp.org/common'

const schema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
}, {
    toJSON: {
        transform(doc, ret: Record<string, any>) {
            ret.id = ret._id
            delete ret._id
            delete ret.password
        }
    }

}); 

schema.pre('save', async function (next) {
    const authenticationService = new AuthenticationService();
    if (this.isModified('password') || this.isNew) {
        const hashedPwd = await authenticationService.pwdToHash(this.get('password') as string);
        this.set('password', hashedPwd);
    };
});

export const User = mongoose.model<UserDoc,UserModel>('User', schema);