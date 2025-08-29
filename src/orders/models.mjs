import mongoose from 'mongoose'

const orderItemSchema = new mongoose.Schema({
        productId: {type: Number, required: true},
        quantity: {type: Number, min: 1, required: true},
        price: {type: Number, min: 0.1, required: true},
    },
    {_id: false})

const orderSchema = new mongoose.Schema({
        orderNumber: {type: String, required: true},
        status: {type: String, enum: ['NEW', 'SHIPPED', 'DELIVERED'], default: 'NEW', required: true},
        userId: {type: String, required: true},
        items: {type: [orderItemSchema], required: true},
    },
    {timestamps: true})

const Order = mongoose.model('orders', orderSchema);

const userSchema = new mongoose.Schema({
    name: {type: String, required: true},
    active: {type: Boolean, required: true, default: false}
})

const User = mongoose.model("User", userSchema);

export {Order, User}
