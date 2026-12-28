import {
  analyseAddress,
  candidateFromRow,
  classifyRow,
  cleanAddressQuery,
  fold,
  type AddressAnalysis,
  type AddressCandidate,
} from './resolve-address'
import { search, type SwissAddressRow } from './swiss-address'

const MAX_ROWS = 6
const MIN_STREET_CHARS = 3

export type { AddressCandidate }

const fitsTypedStreet = (row: SwissAddressRow, typed: AddressAnalysis) => {
  const { streetExact, streetNear } = classifyRow(row, typed)
  return (
    streetExact ||
    streetNear ||
    row.streets.some(street =>
      typed.runs.some(
        run =>
          run.folded.length >= MIN_STREET_CHARS &&
          fold(street).includes(run.folded)
      )
    )
  )
}

export async function suggestAddresses(
  text: string,
  signal?: AbortSignal
): Promise<AddressCandidate[]> {
  const typed = analyseAddress(cleanAddressQuery(text))
  const rows = await search(text, {
    limit: 10,
    signal: signal ?? new AbortController().signal,
  })
  return rows
    .filter(
      row =>
        !row.noNumber &&
        !row.outsideCh &&
        (!row.decimal || /\d\.\d/.test(text)) &&
        fitsTypedStreet(row, typed)
    )
    .slice(0, MAX_ROWS)
    .map(row => candidateFromRow(row))
}
