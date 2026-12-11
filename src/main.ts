import { exampleDeleteUser, exampleInsertCityWithoutUser, exampleUpdateCityPostalCode } from './3nf'

async function main() {
  exampleUpdateCityPostalCode()
  exampleInsertCityWithoutUser()
  exampleDeleteUser()
}

main()
