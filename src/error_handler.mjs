import {GraphQLError} from 'graphql'
import {ApolloServerErrorCode} from '@apollo/server/errors';


export const ErrorTypes = {
    INVALID_INPUT: {code: ApolloServerErrorCode.BAD_REQUEST, status: 400},
    SERVER_ERROR: {code: ApolloServerErrorCode.INTERNAL_SERVER_ERROR, status: 500},
    RECORD_NOT_FOUND: {code: 'NOT_FOUND', status: 404}
}


export const customErrorHandler = (errorType, message) => {
    console.log('Throwing Error:', errorType, message);
    throw new GraphQLError(message, {
        extensions: {
            code: errorType.code,
            http: {
                status: errorType.status
            }
        }
    })
}
