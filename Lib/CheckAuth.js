const checkAuth = () => {
  if (typeof window !== 'undefined') {
    const state = window.__REDUX_STATE__;
    return state?.user?.user || null;
  }
  return null;
};

export { checkAuth };
