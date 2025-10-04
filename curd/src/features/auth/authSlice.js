// features/auth/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  username: "",
  password: "",
  error: "",
  view: "table",
  sortField: "firstName",
  sortOrder: "asc",
  roleFilter: "all",
  search: "",
  skip: 0,
  limit: 10,
  users: [],
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUsername: (state, action) => {
      state.username = action.payload;
    },
    setPassword: (state, action) => {
      state.password = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setView: (state, action) => {
      state.view = action.payload;
    },
    setSortField: (state, action) => {
      state.sortField = action.payload;
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    },
    setRoleFilter: (state, action) => {
      state.roleFilter = action.payload;
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setSkip: (state, action) => {
      state.skip = action.payload;
    },
    setLimit: (state, action) => {
      state.limit = action.payload;
    },
    setUsers: (state, action) => {
      state.users = action.payload;
    },
    resetAuthFields: (state) => {
      state.username = "";
      state.password = "";
      state.error = "";
    },
  },
});

export const {
  setUsername,
  setPassword,
  setError,
  setView,
  setSortField,
  setSortOrder,
  setRoleFilter,
  setSearch,
  setSkip,
  setLimit,
  setUsers,
  resetAuthFields,
} = authSlice.actions;

export default authSlice.reducer;
