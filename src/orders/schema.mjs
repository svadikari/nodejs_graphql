export const typeDefs = `#graphql
type Query {
    users: [User!]
    user(id: ID!): User
    orders: [Order!]
    order(orderNumber: ID!): Order
    ordersByStatus(status: OrderStatus!): [Order!]
}

type Mutation {
    orders(order: OrderInput!): Order
    users(user: UserInput!): User
}

input UserInput {
    name: String!
}
input OrderInput {
    orderNumber: String!
    status: OrderStatus!
    userId: String!
    items: [OrderItemInput!]!
}

input OrderItemInput {
    productId: Int!
    quantity: Int!
    price: Float!
}

type User {
    id: ID!
    name: String!
    active: Boolean!
    orders: [Order!]
}

type Order {
    id: ID!,
    orderNumber: String!
    status: OrderStatus!
    userId: String!
    items: [OrderItem!]!
}

enum OrderStatus {
    NEW
    SHIPPED
    COMPLETED
}

type OrderItem {
    productId: Int!
    price: Float!
    quantity: Int!
    productDetails: Product
}
type Product {
    name: String!
    description: String!
    price: Float!
}
`
