import { gql } from '@apollo/client'
import type { TypedDocumentNode } from '@apollo/client'

export type CreateUserInput = {
  name: string
  username: string
  email: string
}

export type CreateUserData = {
  createUser: {
    __typename?: 'User'
    id: string
    email: string
  }
}

export type CreateUserVariables = {
  input: CreateUserInput
}

/** Typed document, so `useMutation` infers the variables and the result. */
export const CREATE_USER: TypedDocumentNode<CreateUserData, CreateUserVariables> = gql`
  mutation CreateUser($input: CreateUserInput!) {
    createUser(input: $input) {
      id
      email
    }
  }
`

/**
 * The form only asks for an email, but the API also requires a name and a
 * username. Both are derived from the part before the `@`, as a stand-in
 * until a real signup flow collects them.
 */
export function toCreateUserInput(email: string): CreateUserInput {
  const localPart = email.slice(0, email.indexOf('@'))
  return { name: localPart, username: localPart, email }
}
