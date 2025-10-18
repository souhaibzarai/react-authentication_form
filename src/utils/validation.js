export const areFieldsEmpty = (...fields) => {
  return fields.some(field => field.trim() === '');
}

export const isEmailTaken = (usersList, email) => {
  return usersList.some(user => user.email === email)
}

export const arePasswordsMatching = (password, confirmPassword) => {
  return password === confirmPassword
};