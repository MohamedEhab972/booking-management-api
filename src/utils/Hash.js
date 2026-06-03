import bcrypt from "bcrypt";

export const generateHash = async (password) => {
  let encryptedPassword = await bcrypt.hash(password, 10);
  return encryptedPassword;
};

export const comparePassword = async (password, encryptedPassword) => {
  let comparePassword = await bcrypt.compare(password, encryptedPassword);
  return comparePassword;
};
