import {
  exampleDeletePhone,
  exampleInsertPhoneForExistUser,
  exampleInsertUserWithoutPhone,
  exampleUpdateUserName,
} from './2nf'

async function main() {
  exampleUpdateUserName()
  exampleInsertPhoneForExistUser()
  exampleInsertUserWithoutPhone()
  exampleDeletePhone()
}

main()
