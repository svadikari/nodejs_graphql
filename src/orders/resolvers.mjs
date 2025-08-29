import {
    createOrder,
    createUser,
    getOrderByOrderNumber,
    getOrders,
    getOrdersByStatus,
    getOrdersByUserId,
    getProductDetails,
    getUserById,
    getUsers
} from './handlers.mjs'
import {User} from './models.mjs'

export const resolvers = {
    Query: {
        users: () => getUsers(),
        user: (_, args) => getUserById(args.id),
        orders: () => getOrders(),
        order: (_, args) => getOrderByOrderNumber(args.orderNumber),
        ordersByStatus: (_, args) => getOrdersByStatus(args.status),
    },
    Mutation: {
        users: (_, args) => createUser(args.user),
        orders: (parent, args) => createOrder(args.order),
    },
    User: {
        orders: (parent, args) => getOrdersByUserId(parent.id)
    },
    OrderItem: {
        productDetails: (parent, args) => getProductDetails(parent.productId)
    }
}
