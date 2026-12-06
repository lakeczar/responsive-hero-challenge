import type { MockLink } from '@apollo/client/testing'
import { MockedProvider } from '@apollo/client/testing/react'
import { render } from '@testing-library/react'
import type { ReactElement } from 'react'

/** Renders with a mocked Apollo client, so tests never reach the network. */
export function renderWithApollo(
  ui: ReactElement,
  mocks: readonly MockLink.MockedResponse[] = [],
) {
  return render(<MockedProvider mocks={mocks}>{ui}</MockedProvider>)
}
