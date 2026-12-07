import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'

/**
 * GraphQLZero is a public mock API: it validates the request against its
 * schema and returns a realistic response, but stores nothing. Set
 * `VITE_GRAPHQL_URL` at build time to point at another endpoint.
 */
const DEFAULT_GRAPHQL_URL = 'https://graphqlzero.almansi.me/api'

export function createApolloClient() {
  return new ApolloClient({
    link: new HttpLink({
      uri: import.meta.env.VITE_GRAPHQL_URL ?? DEFAULT_GRAPHQL_URL,
    }),
    cache: new InMemoryCache(),
  })
}
