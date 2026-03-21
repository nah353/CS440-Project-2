import * as AuthAPI from "../../api/auth";
import { setAuthToken, getAuthToken } from "../../api/client";

const AuthController = {
  getToken() {
    return getAuthToken();
  },

  async getCurrentUser() {
    return AuthAPI.getCurrentUser();
  },

  async login(payload) {
    const res = await AuthAPI.loginUser(payload);
    if (res?.token) setAuthToken(res.token);
    return res;
  },

  async register(payload) {
    const res = await AuthAPI.registerUser(payload);
    if (res?.token) setAuthToken(res.token);
    return res;
  },

  async logout() {
    const res = await AuthAPI.logoutUser();
    setAuthToken(null);
    return res;
  }
};

export default AuthController;
