import mongoose, { Schema } from 'mongoose';


const UserSchema = new Schema(
    {
        firstName: {
            type: String,
            required: true,

        },
        lastName: {
            type: String,
            required: true,

        },
        email: {
            type: String,
            required: true,
            unique: true

        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ['customer', 'vendor'],
            default: 'customer'
        },
        phoneNumber: {
            type: String,
            required: true
        },
        address1: {
            type: String,
            required: true,
        },
        state: {
            type: String,
            required: true,
        },

        city: {
            type: String,

            required: true,
        },
        pincode: {
            type: String,
            required: true,
        },

        businessName: {
            type: String,
            required: function () {
                return this.role === "vendor"
            }
        },
        gstNumber: {
            type: String,

        },
        businessAddress: {
            type: String,
            required: function () {
                return this.role === "vendor"
            },
        },
        panNumber: {
            type: String,

        },


    }, {
    timestamps: true
})



export const User = mongoose.model("User", UserSchema)