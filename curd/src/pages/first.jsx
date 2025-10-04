// pages/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Avatar, Box, TextField, Button, Select, Pagination, MenuItem,
  ToggleButtonGroup, ToggleButton, FormControl, InputLabel, Dialog,
  DialogTitle, DialogContent, DialogActions, AppBar, Toolbar, Typography
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import {
  setSortField, setSortOrder, setRoleFilter, setSearch,
  setSkip, setLimit, setUsers
} from "../features/auth/authSlice";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { view, sortField, sortOrder, roleFilter, search, skip, limit, users } =
    useSelector((state) => state.auth);

  const [openDialog, setOpenDialog] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", age: "", phone: "", username: "",
    bloodGroup: "", gender: "", height: "", weight: "",
    companyName: "", companyTitle: ""
  });

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const url = search.trim()
          ? `https://dummyjson.com/users/search?q=${search}&limit=${limit}&skip=${skip}&sortBy=${sortField}&order=${sortOrder}`
          : `https://dummyjson.com/users?limit=${limit}&skip=${skip}&sortBy=${sortField}&order=${sortOrder}`;
        const res = await fetch(url);
        const data = await res.json();
        dispatch(setUsers(data.users));
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };
    fetchUsers();
  }, [skip, limit, sortField, sortOrder, search, dispatch]);

  // ---------------- CRUD ----------------
  const handleDelete = async (id) => {
    try {
      await fetch(`https://dummyjson.com/users/${id}`, { method: "DELETE" });
      dispatch(setUsers(users.filter((u) => u.id !== id)));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const handleEdit = (user) => {
    setEditUser(user);
    setFormData({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      age: user.age || "",
      phone: user.phone || "",
      username: user.username || "",
      bloodGroup: user.bloodGroup || "",
      gender: user.gender || "",
      height: user.height || "",
      weight: user.weight || "",
      companyName: user.company?.name || "",
      companyTitle: user.company?.title || ""
    });
    setOpenDialog(true);
  };

  const handleAdd = () => {
    setEditUser(null);
    setFormData({
      firstName: "", lastName: "", age: "", phone: "", username: "",
      bloodGroup: "", gender: "", height: "", weight: "",
      companyName: "", companyTitle: ""
    });
    setOpenDialog(true);
  };

  const handleSave = async () => {
    try {
      const userPayload = {
        ...formData,
        company: { name: formData.companyName, title: formData.companyTitle }
      };
      if (editUser) {
        const res = await fetch(`https://dummyjson.com/users/${editUser.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userPayload),
        });
        const updated = await res.json();
        dispatch(setUsers(users.map((u) => (u.id === updated.id ? { ...u, ...updated } : u))));
      } else {
        const res = await fetch(`https://dummyjson.com/users/add`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userPayload),
        });
        const created = await res.json();
        dispatch(setUsers([created, ...users]));
      }
      setOpenDialog(false);
    } catch (err) {
      console.error("Save failed:", err);
    }
  };
  // --------------------------------------

  const goToUserPage = (id) => navigate(`/user/${id}`);
  const handleLogout = () => { localStorage.clear(); navigate("/login"); };

  const filteredUsers = users.filter(u => roleFilter === "all" || u.role === roleFilter);

  return (
    <Container sx={{ mt: 4, mb: 4, maxWidth: "98%" }}>
      {/* 🔹 TOPBAR */}
      <AppBar position="static" sx={{ mb: 3, borderRadius: 2, background: "#6a1b9a" }}>
        <Toolbar sx={{ flexWrap: "wrap", gap: 2 }}>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Admin Dashboard</Typography>

          <TextField
            size="small"
            variant="outlined"
            label="Search"
            value={search}
            onChange={(e) => { dispatch(setSearch(e.target.value)); dispatch(setSkip(0)); }}
            sx={{ background: "white", borderRadius: 1 }}
          />

          <FormControl size="small" sx={{ minWidth: 80, background: "white", borderRadius: 1 }}>
            <InputLabel>Item</InputLabel>
            <Select
              value={limit}
              onChange={(e) => { dispatch(setLimit(e.target.value)); dispatch(setSkip(0)); }}
              label="Item"
            >
              <MenuItem value={5}>5</MenuItem>
              <MenuItem value={10}>10</MenuItem>
              <MenuItem value={15}>15</MenuItem>
              <MenuItem value={20}>20</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 120, background: "white", borderRadius: 1 }}>
            <InputLabel>Sort Field</InputLabel>
            <Select
              value={sortField}
              onChange={(e) => dispatch(setSortField(e.target.value))}
              label="Sort Field"
            >
              <MenuItem value="firstName">Name</MenuItem>
              <MenuItem value="age">Age</MenuItem>
            </Select>
          </FormControl>

          <Button
            variant="contained"
            color="secondary"
            onClick={() => dispatch(setSortOrder(sortOrder === "asc" ? "desc" : "asc"))}
          >
            {sortField === "firstName" ? `Name ${sortOrder === "asc" ? "↑" : "↓"}` : `Age ${sortOrder === "asc" ? "↑" : "↓"}`}
          </Button>

          <ToggleButtonGroup
            value={roleFilter}
            exclusive
            onChange={(_, newRole) => newRole && dispatch(setRoleFilter(newRole))}
            size="small"
          >
            <ToggleButton value="all">All</ToggleButton>
            <ToggleButton value="user">User</ToggleButton>
            <ToggleButton value="moderator">Moderator</ToggleButton>
            <ToggleButton value="admin">Admin</ToggleButton>
          </ToggleButtonGroup>

          <Button variant="contained" color="success" onClick={handleAdd}>Add User</Button>
          <Button variant="contained" color="error" onClick={handleLogout}>Logout</Button>
        </Toolbar>
      </AppBar>

      {/* Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>Avatar</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Username</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Age</TableCell>
              <TableCell>Gender</TableCell>
              <TableCell>Blood Group</TableCell>
              <TableCell>Height</TableCell>
              <TableCell>Weight</TableCell>
              <TableCell>Company Name</TableCell>
              <TableCell>Company Title</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell><Avatar src={user.image} /></TableCell>
                <TableCell>{user.firstName} {user.lastName}</TableCell>
                <TableCell>{user.username}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.phone}</TableCell>
                <TableCell>{user.age}</TableCell>
                <TableCell>{user.gender}</TableCell>
                <TableCell>{user.bloodGroup}</TableCell>
                <TableCell>{user.height}</TableCell>
                <TableCell>{user.weight}</TableCell>
                <TableCell>{user.company?.name}</TableCell>
                <TableCell>{user.company?.title}</TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>
                  <Button size="small" onClick={() => handleEdit(user)}>Edit</Button>
                  <Button size="small" color="error" onClick={() => handleDelete(user.id)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box display="flex" justifyContent="center" mt={3}>
        <Pagination
          count={Math.ceil(100 / limit)}
          page={Math.floor(skip / limit) + 1}
          onChange={(_, newPage) => dispatch(setSkip((newPage - 1) * limit))}
          variant="outlined"
          shape="rounded"
        />
      </Box>

      {/* Add/Edit Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>{editUser ? "Edit User" : "Add User"}</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          {["firstName","lastName","username","age","phone","gender","bloodGroup","height","weight","companyName","companyTitle"].map(field => (
            <TextField
              key={field}
              label={field.charAt(0).toUpperCase() + field.slice(1)}
              type={["age","height","weight"].includes(field) ? "number" : "text"}
              value={formData[field]}
              onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
            />
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
