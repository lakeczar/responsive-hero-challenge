import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'

/**
 * GraphQLZero is a public mock API: it validates the request against its
 * schema and returns a realistic response, but stores nothing.
 */
const GRAPHQL_URL = 'https://graphqlzero.almansi.me/api'

export function createApolloClient() {
  return new ApolloClient({
    link: new HttpLink({ uri: GRAPHQL_URL }),
    cache: new InMemoryCache(),
  })
}
