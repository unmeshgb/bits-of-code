import { createStore } from "redux";
import { userReducer } from "../Store/user";

export const store = createStore(userReducer);

if (typeof window !== 'undefined') {
  window.__REDUX_STATE__ = store.getState();
  store.subscribe(() => {
    window.__REDUX_STATE__ = store.getState();
  });
}
