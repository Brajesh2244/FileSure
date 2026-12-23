import source from '../../data/filings.json?raw'
import { parseFilings } from './report'

// Keep the bundled-file adapter separate from validation and the React shell.
export function loadCompanyReport() {
  return parseFilings(source)
}
