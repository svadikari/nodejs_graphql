import {Order, User} from './models.mjs'
import {customErrorHandler, ErrorTypes} from '../error_handler.mjs'
import {getProductDetailsById} from '../products/product-client.mjs'

const createUser = async (userPayload) => {
    try {
        const user = new User(userPayload);
        await user.save();
        return user;
    } catch (error) {
        customErrorHandler(ErrorTypes.SERVER_ERROR, error);
    }
}
const getUsers = async () => {
    return await User.find();
}

const getUserById = async (id) => {
    const user = await User.findById(id);
    if (!user) {
        customErrorHandler(ErrorTypes.RECORD_NOT_FOUND, `User not found for ${id}`);
    }
    return user;
}

const createOrder = async (orderPayload) => {
    try {
        const order = new Order(orderPayload);
        await order.save();
        return order;
    } catch (error) {
        customErrorHandler(ErrorTypes.SERVER_ERROR, error);
    }
}

const getOrderByOrderNumber = async (orderNum) => {
    const order = await Order.findOne({orderNumber: orderNum});
    if (!order.orderNumber) {
        customErrorHandler(ErrorTypes.RECORD_NOT_FOUND, `Order not found for ${orderNum}`);
    }
    return order;
}

const getOrdersByUserId = async (userId) => {
    return await Order.find({userId: userId});
}

const getOrdersByStatus = async (status) => {
    return await Order.find({status: status});
}

const getOrders = async () => {
    return await Order.find();
}

const getProductDetails = async (productId) => {
    return await getProductDetailsById(productId)
}

export {
    getUsers,
    getOrders,
    getOrdersByStatus,
    createUser,
    createOrder,
    getUserById,
    getOrderByOrderNumber,
    getOrdersByUserId,
    getProductDetails,
}
