import {ApolloServer} from '@apollo/server'
import {startStandaloneServer} from '@apollo/server/standalone'
import env from 'dotenv'
import {typeDefs} from './orders/schema.mjs'
import {resolvers} from './orders/resolvers.mjs'
import {connectDB} from './database.mjs'

env.config();

const PORT = process.env.PORT || 4000;
const ENABLE_DEBUG = process.env.ENABLE_DEBUG || false

const server = new ApolloServer({
    typeDefs,
    resolvers,
    includeStacktraceInErrorResponses: ENABLE_DEBUG,
});

connectDB();

const {url} = await startStandaloneServer(server, {
    listen: {port: PORT}
});
console.log("Server started successfully, url: " + url);
