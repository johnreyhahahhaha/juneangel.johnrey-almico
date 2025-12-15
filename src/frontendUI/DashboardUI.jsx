// clinic/src/frontend/dashboard/DashboardUI.jsx
import React from "react";
import {
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Drawer,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  CssBaseline,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Chip,
} from "@mui/material";

// Helper function to calculate age from birth date
const calculateAge = (birthDate) => {
  if (!birthDate) return "";
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
}
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  Person as PersonIcon,
  Event as EventIcon,
  Inventory as InventoryIcon,
  Assessment as AssessmentIcon,
  Cancel as CancelIcon,
} from "@mui/icons-material";

function DashboardUI({
  open,
  toggleDrawer,
  selectedMenu,
  setSelectedMenu,
  staffList,
  patientList,
  appointmentList,
  inventoryList,
  dashboardStats,
  formData,
  errors,
  columns,
  dialogOpen,
  setDialogOpen,
  editDialogOpen,
  setEditDialogOpen,
  handleAddStaff,
  handleChange,
  handleUpdateStaff,
  handleOpenEdit,
  handleDeleteStaff,
  handleDeletePatient,
  handleCancelAppointment,
  handleDeleteInventory,
  handleOpenEditInventory,
  onLogout,
  searchQuery,
  setSearchQuery,
}) {
  // 🔍 Filter staff list based on search query
  const filteredStaff = staffList.filter((staff) =>
    Object.values(staff)
      .join(" ")
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/* Top AppBar */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: 'primary.main',
          color: 'white'
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={toggleDrawer}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap>
            Admin Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      <Drawer
        variant="temporary"
        open={open}
        onClose={toggleDrawer}
        sx={{
          "& .MuiDrawer-paper": { width: 240, boxSizing: "border-box" },
        }}
      >
        <Toolbar />
        <List>
          <ListItem button onClick={() => setSelectedMenu("dashboard")}>
            <ListItemIcon>
              <DashboardIcon />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("patients")}>
            <ListItemIcon>
              <PersonIcon />
            </ListItemIcon>
            <ListItemText primary="Patients" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("appointments")}>
            <ListItemIcon>
              <EventIcon />
            </ListItemIcon>
            <ListItemText primary="Appointments" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("inventory")}>
            <ListItemIcon>
              <InventoryIcon />
            </ListItemIcon>
            <ListItemText primary="Inventory" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("staff")}>
            <ListItemIcon>
              <PeopleIcon />
            </ListItemIcon>
            <ListItemText primary="Staff Management" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("reports")}>
            <ListItemIcon>
              <AssessmentIcon />
            </ListItemIcon>
            <ListItemText primary="Reports" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("settings")}>
            <ListItemIcon>
              <SettingsIcon />
            </ListItemIcon>
            <ListItemText primary="Settings" />
          </ListItem>
          <ListItem button onClick={onLogout}>
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItem>
        </List>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 8,
          minHeight: "100vh",
          backgroundColor: "#f4f6f8",
        }}
      >
        {selectedMenu === "dashboard" && (
          <>
            <Typography variant="h4" gutterBottom>
              Welcome, Admin 👋
            </Typography>
              {/* Quick actions for admin: allow admin to jump to other management pages */}
              <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                <Button variant="contained" color="primary" onClick={() => setSelectedMenu('patients')}>Register / Manage Patients</Button>
                <Button variant="contained" color="secondary" onClick={() => setSelectedMenu('appointments')}>Schedule Appointments</Button>
                <Button variant="contained" sx={{ background: 'linear-gradient(45deg,#4caf50,#81c784)' }} onClick={() => setSelectedMenu('staff')}>Manage Staff</Button>
                <Button variant="outlined" onClick={() => setSelectedMenu('inventory')}>Inventory</Button>
              </Box>
            <Box sx={{ mt: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper
                    sx={{
                      p: 3,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      background: 'linear-gradient(45deg, #2196F3, #21CBF3)'
                    }}
                  >
                    <Typography variant="h6" color="white">Total Patients</Typography>
                    <Typography variant="h4" color="white">{dashboardStats.totalPatients}</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper
                    sx={{
                      p: 3,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      background: 'linear-gradient(45deg, #4CAF50, #81C784)'
                    }}
                  >
                    <Typography variant="h6" color="white">Today's Appointments</Typography>
                    <Typography variant="h4" color="white">{dashboardStats.todayAppointments}</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper
                    sx={{
                      p: 3,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      background: 'linear-gradient(45deg, #FF9800, #FFB74D)'
                    }}
                  >
                    <Typography variant="h6" color="white">Total Staff</Typography>
                    <Typography variant="h4" color="white">{dashboardStats.totalStaff}</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper
                    sx={{
                      p: 3,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      background: 'linear-gradient(45deg, #9C27B0, #BA68C8)'
                    }}
                  >
                    <Typography variant="h6" color="white">Low Stock Items</Typography>
                    <Typography variant="h4" color="white">{dashboardStats.lowStock}</Typography>
                  </Paper>
                </Grid>
              </Grid>

              {/* Recent Appointments */}
              <Paper sx={{ mt: 3, p: 2 }}>
                <Typography variant="h6" gutterBottom>Recent Appointments</Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Date</TableCell>
                        <TableCell>Time</TableCell>
                        <TableCell>Patient</TableCell>
                        <TableCell>Doctor</TableCell>
                        <TableCell>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {dashboardStats.recentAppointments?.map((appointment) => (
                        <TableRow key={appointment.appointment_id}>
                          <TableCell>{new Date(appointment.appointment_date).toLocaleDateString()}</TableCell>
                          <TableCell>{appointment.appointment_time}</TableCell>
                          <TableCell>{`${appointment.first_name} ${appointment.last_name}`}</TableCell>
                          <TableCell>{appointment.doctor_name}</TableCell>
                          <TableCell>
                            <Chip 
                              label={appointment.status}
                              color={
                                appointment.status === 'Completed' ? 'success' :
                                appointment.status === 'Cancelled' ? 'error' :
                                appointment.status === 'No-Show' ? 'warning' : 'primary'
                              }
                              size="small"
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
                {/* Recent Vitals */}
                <Paper sx={{ mt: 3, p: 2 }}>
                  <Typography variant="h6" gutterBottom>Recent Vitals</Typography>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Appointment</TableCell>
                          <TableCell>Patient</TableCell>
                          <TableCell>Nurse</TableCell>
                          <TableCell>BP</TableCell>
                          <TableCell>Temp</TableCell>
                          <TableCell>When</TableCell>
                        </TableRow>
                      </TableHead>  
                      <TableBody>
                        {dashboardStats.recentVitals?.map((v) => (
                          <TableRow key={v.vitals}>
                            <TableCell>{v.appointment_id}</TableCell>
                            <TableCell>{`${v.first_name ?? ''} ${v.last_name ?? ''}`.trim() || '-'}</TableCell>
                            <TableCell>{v.nurse_name ?? '-'}</TableCell>
                            <TableCell>{v.blood_pressure ?? '-'}</TableCell>
                            <TableCell>{v.temperature ?? '-'}</TableCell>
                            <TableCell>{new Date(v.updated_at || v.created_at).toLocaleString()}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Paper>
            </Box>
          </>
        )}

        {selectedMenu === "patients" && (
          <>
            <Typography variant="h4" gutterBottom>
              Patient Records
            </Typography>
            <Paper sx={{ p: 2, mb: 2 }}>
              <Box display="flex" justifyContent="space-between" mb={2}>
                <TextField
                  variant="outlined"
                  placeholder="Search patients..."
                  size="small"
                />
                <Button variant="contained" startIcon={<AddIcon />}>
                  Add Patient
                </Button>
              </Box>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Patient ID</TableCell>
                      <TableCell>Name</TableCell>
                      <TableCell>Age</TableCell>
                      <TableCell>Gender</TableCell>
                      <TableCell>Contact</TableCell>
                      <TableCell>Last Visit</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {patientList.length > 0 ? (
                      patientList
                        .filter(patient => 
                          `${patient.first_name} ${patient.last_name}`
                            .toLowerCase()
                            .includes(searchQuery.toLowerCase())
                        )
                        .map((patient) => (
                          <TableRow key={patient.patient_id}>
                            <TableCell>{patient.patient_id}</TableCell>
                            <TableCell>{`${patient.first_name} ${patient.last_name}`}</TableCell>
                            <TableCell>
                              {calculateAge(patient.birth_date)}
                            </TableCell>
                            <TableCell>{patient.gender}</TableCell>
                            <TableCell>{patient.contact_number}</TableCell>
                            <TableCell>
                              {new Date(patient.date_registered).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <IconButton color="primary" onClick={() => handleOpenEdit(patient)}>
                                <EditIcon />
                              </IconButton>
                              <IconButton 
                                color="error" 
                                onClick={() => handleDeletePatient(patient.patient_id)}
                              >
                                <DeleteIcon />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={7} align="center">
                          No patients found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </>
        )}

        {selectedMenu === "appointments" && (
          <>
            <Typography variant="h4" gutterBottom>
              Appointment Management
            </Typography>
            <Paper sx={{ p: 2, mb: 2 }}>
              <Box display="flex" justifyContent="space-between" mb={2}>
                <TextField
                  variant="outlined"
                  placeholder="Search appointments..."
                  size="small"
                />
                <Button variant="contained" startIcon={<AddIcon />}>
                  Schedule Appointment
                </Button>
              </Box>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Date</TableCell>
                      <TableCell>Time</TableCell>
                      <TableCell>Patient</TableCell>
                      <TableCell>Doctor</TableCell>
                      <TableCell>Type</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {appointmentList.length > 0 ? (
                      appointmentList
                        .filter(appointment => 
                          `${appointment.patient_first_name} ${appointment.patient_last_name} ${appointment.doctor_name}`
                            .toLowerCase()
                            .includes(searchQuery.toLowerCase())
                        )
                        .map((appointment) => (
                          <TableRow key={appointment.appointment_id}>
                            <TableCell>{new Date(appointment.appointment_date).toLocaleDateString()}</TableCell>
                            <TableCell>{appointment.appointment_time}</TableCell>
                            <TableCell>{`${appointment.patient_first_name} ${appointment.patient_last_name}`}</TableCell>
                            <TableCell>{appointment.doctor_name}</TableCell>
                            <TableCell>{appointment.reason_for_visit}</TableCell>
                            <TableCell>
                              <Chip 
                                label={appointment.status}
                                color={
                                  appointment.status === 'Completed' ? 'success' :
                                  appointment.status === 'Cancelled' ? 'error' :
                                  appointment.status === 'No-Show' ? 'warning' : 'primary'
                                }
                                size="small"
                              />
                            </TableCell>
                            <TableCell>
                              <IconButton 
                                color="error" 
                                onClick={() => handleCancelAppointment && handleCancelAppointment(appointment.appointment_id)}
                                disabled={['Completed', 'Cancelled'].includes(appointment.status)}
                              >
                                <CancelIcon />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={7} align="center">
                          No appointments found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </>
        )}

        {selectedMenu === "inventory" && (
          <>
            <Typography variant="h4" gutterBottom>
              Inventory Management
            </Typography>
            <Paper sx={{ p: 2, mb: 2 }}>
              <Box display="flex" justifyContent="space-between" mb={2}>
                <TextField
                  variant="outlined"
                  placeholder="Search inventory..."
                  size="small"
                />
                <Button variant="contained" startIcon={<AddIcon />}>
                  Add Item
                </Button>
              </Box>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Item ID</TableCell>
                      <TableCell>Name</TableCell>
                      <TableCell>Category</TableCell>
                      <TableCell>Quantity</TableCell>
                      <TableCell>Unit</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {inventoryList.length > 0 ? (
                      inventoryList
                        .filter(item => 
                          item.item_name.toLowerCase().includes(searchQuery.toLowerCase())
                        )
                        .map((item) => (
                          <TableRow key={item.item_id}>
                            <TableCell>{item.item_id}</TableCell>
                            <TableCell>{item.item_name}</TableCell>
                            <TableCell>{item.description}</TableCell>
                            <TableCell>{item.current_stock}</TableCell>
                            <TableCell>{item.unit_of_measure}</TableCell>
                            <TableCell>
                              <Chip 
                                label={item.current_stock <= item.reorder_level ? 'Low Stock' : 'In Stock'}
                                color={item.current_stock <= item.reorder_level ? 'error' : 'success'}
                                size="small"
                              />
                            </TableCell>
                            <TableCell>
                              <IconButton color="primary" onClick={() => handleOpenEditInventory(item)}>
                                <EditIcon />
                              </IconButton>
                              <IconButton 
                                color="error" 
                                onClick={() => handleDeleteInventory(item.item_id)}
                              >
                                <DeleteIcon />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={7} align="center">
                          No inventory items found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </>
        )}

        {selectedMenu === "reports" && (
          <>
            <Typography variant="h4" gutterBottom>
              Reports & Analytics
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    Patient Statistics
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Charts and graphs will be displayed here
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    Revenue Analysis
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Financial charts will be displayed here
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    Monthly Summary
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Detailed monthly reports will be displayed here
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </>
        )}

        {selectedMenu === "staff" && (
          <>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={2}
              flexWrap="wrap"
              gap={2}
            >
              <Typography variant="h4" gutterBottom>
                Staff Management
              </Typography>
              <Box display="flex" alignItems="center" gap={2}>
                {/* 🔍 Modern Search Bar */}
                <TextField
                  variant="outlined"
                  placeholder="Search staff..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  sx={{
                    width: 350,
                    backgroundColor: "white",
                    borderRadius: "50px",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "50px",
                      paddingRight: "8px",
                    },
                    "& input": {
                      padding: "10px 14px",
                    },
                  }}
                  InputProps={{
                    startAdornment: (
                      <SearchIcon sx={{ color: "gray", mr: 1 }} fontSize="small" />
                    ),
                  }}
                />
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => setDialogOpen(true)}
                  sx={{ background: "linear-gradient(45deg, #4caf50, #81c784)" }}
                >
                  Add Staff
                </Button>
              </Box>
            </Box>

            {/* Staff Table */}
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>No.</TableCell>
                    {columns.map((col) => (
                      <TableCell key={col}>
                        {col
                          .replace("_", " ")
                          .replace(/\b\w/g, (l) => l.toUpperCase())}
                      </TableCell>
                    ))}
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredStaff.length > 0 ? (
                    filteredStaff.map((staff, idx) => (
                      <TableRow key={idx}>
                        <TableCell>{idx + 1}</TableCell>
                        {columns.map((col) => (
                          <TableCell key={col}>{staff[col] ?? "-"}</TableCell>
                        ))}
                        <TableCell>
                          <IconButton
                            color="primary"
                            onClick={() => handleOpenEdit(staff)}
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            color="error"
                            onClick={() => handleDeleteStaff(staff.id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={columns.length + 1} align="center">
                        No staff found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Add Dialog */}
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
              <DialogTitle>Add New Staff</DialogTitle>
              <DialogContent>
                {[
                  { name: "username", label: "Username" },
                  { name: "full_name", label: "Full Name" },
                  { name: "email", label: "Email" },
                  { name: "phone", label: "Phone" },
                  { name: "address", label: "Address" },
                  { name: "position", label: "Position" },
                  { name: "password", label: "Password", type: "password" },
                ].map((field) => (
                  <TextField
                    key={field.name}
                    margin="dense"
                    name={field.name}
                    label={field.label}
                    type={field.type || "text"}
                    fullWidth
                    required
                    value={formData[field.name]}
                    onChange={handleChange}
                    error={!!errors[field.name]}
                    helperText={errors[field.name] || ""}
                  />
                ))}
                <TextField
                  margin="dense"
                  name="date_of_birth"
                  label="Date of Birth"
                  type="date"
                  fullWidth
                  value={formData.date_of_birth}
                  onChange={handleChange}
                  InputLabelProps={{ shrink: true }}
                />
                <TextField
                  select
                  margin="dense"
                  name="gender"
                  label="Gender"
                  fullWidth
                  required
                  value={formData.gender}
                  onChange={handleChange}
                  error={!!errors.gender}
                  helperText={errors.gender || ""}
                  SelectProps={{ native: true }}
                >
                  <option value=""></option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </TextField>
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAddStaff} variant="contained">
                  Save
                </Button>
              </DialogActions>
            </Dialog>

            {/* Edit Dialog */}
            <Dialog
              open={editDialogOpen}
              onClose={() => setEditDialogOpen(false)}
            >
              <DialogTitle>Edit Staff</DialogTitle>
              <DialogContent>
                {[
                  { name: "username", label: "Username" },
                  { name: "full_name", label: "Full Name" },
                  { name: "email", label: "Email" },
                  { name: "phone", label: "Phone" },
                  { name: "address", label: "Address" },
                  { name: "position", label: "Position" },
                ].map((field) => (
                  <TextField
                    key={field.name}
                    margin="dense"
                    name={field.name}
                    label={field.label}
                    type={field.type || "text"}
                    fullWidth
                    required
                    value={formData[field.name]}
                    onChange={handleChange}
                    error={!!errors[field.name]}
                    helperText={errors[field.name] || ""}
                  />
                ))}
                <TextField
                  margin="dense"
                  name="date_of_birth"
                  label="Date of Birth"
                  type="date"
                  fullWidth
                  value={formData.date_of_birth}
                  onChange={handleChange}
                  InputLabelProps={{ shrink: true }}
                />
                <TextField
                  select
                  margin="dense"
                  name="gender"
                  label="Gender"
                  fullWidth
                  required
                  value={formData.gender}
                  onChange={handleChange}
                  error={!!errors.gender}
                  helperText={errors.gender || ""}
                  SelectProps={{ native: true }}
                >
                  <option value=""></option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </TextField>
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleUpdateStaff} variant="contained">
                  Update
                </Button>
              </DialogActions>
            </Dialog>
          </>
        )}

        {selectedMenu === "settings" && (
          <>
            <Typography variant="h4" gutterBottom>
              Settings
            </Typography>
            <Typography>System settings go here.</Typography>
          </>
        )}
      </Box>
    </Box>
  );
}

export default DashboardUI;
