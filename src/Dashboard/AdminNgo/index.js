import React, { useState, useEffect, useRef } from "react";
import {
  Container,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Box,
  CircularProgress,
  Chip,
} from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";
import TablePagination from "@mui/material/TablePagination";
import Divider from "@mui/material/Divider";
import { useNavigate } from "react-router-dom";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import { classes } from "./style";
import DeleteDialog from "./DeletDialog";
import patientImg from "./assets/Being Patient 1.png";
import { isAdminViewOnly } from "../../utils/authPermissions";

const AdminNgo = () => {
  const navigate = useNavigate();
  const [ngoData, setNgoData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ngoDeleteID, setNgoDeleteID] = useState("");
  const [filters, setFilters] = useState({
    laptopsRequired: "",
    purpose: "",
    location: "",
    status: "",
    donor: "",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const [filterOptions, setFilterOptions] = useState({
    laptopsRequired: [],
    purpose: [],
    location: [],
    status: [],
    donor: [],
  });

  const [editStatus, setEditStatus] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [ngoIdToChange, setNgoIdToChange] = useState(null);
  const [type, setType] = useState("");
  const [donor, setDonor] = useState(null);
  const [typeSelections, setTypeSelections] = useState({});
  const [donorSelections, setDonorSelections] = useState({});
  const [open, setOpen] = useState(false);
  const dialogRef = useRef(null);
  const NgoType = ["1 to one", "1 to many"];
  const AssociatedDoner = ["Accenture", "Amazon", "Eaton", "S&P Global"];
  const [availableDonors, setAvailableDonors] = useState(AssociatedDoner);
  const parseDonorList = (val) =>
    String(val || "")
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s && !["null", "none", "n/a", "-"].includes(s.toLowerCase()));


  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_NgoInformationApi}?type=registration`
        );
        const data = response.data.data;

        setNgoData(data);
        setLoading(false);
        setEditStatus(false);

        const laptopsRequiredOptions = [
          ...new Set(data.map((item) => item["Laptop require"])),
        ];
        const purposeOptions = [
          ...new Set(data.map((item) => (item.expectedOutcome || item.primaryUse || "").trim()).filter(Boolean)),
        ];
        const locationOptions = [...new Set(data.map((item) => item.location))];
        const statusOptions = [
          "Draft",
          "Submitted Request",
          "In Progress",
          "Approved",
          "Dispatched",
          "Delivered",
          "Rejected",
        ]; // Set status options manually
        const backendDonors = Array.isArray(response.data?.availableDonors)
          ? response.data.availableDonors
          : [];
        const donorOptions = [
          ...new Set([
            ...AssociatedDoner,
            ...backendDonors.flatMap((d) => parseDonorList(d)),
            ...data.flatMap((item) => parseDonorList(item["Doner"])),
          ]),
        ].sort((a, b) => a.localeCompare(b));
        setAvailableDonors(donorOptions);

        setFilterOptions({
          laptopsRequired: laptopsRequiredOptions,
          purpose: purposeOptions,
          location: locationOptions,
          status: statusOptions,
          donor: donorOptions,
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
    fetchData();
  }, [editStatus]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    setPage(0);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  const handleRowClick = (id) => {
    navigate(`/ngo/${id}`);
  };

  const handleDelete = async () => {
    if (isAdminViewOnly()) {
      alert("You have view-only admin access. Deleting is not permitted.");
      return;
    }
    try {
      // Update local state by filtering out the deleted entry
      const updatedData = ngoData?.filter((ngo) => ngo.Id !== ngoDeleteID);
      setNgoData(updatedData);
      setOpenDeleteDialog(false);
      setEditStatus(true);

      // Await axios delete request
      await fetch(
        `${process.env.REACT_APP_NgoInformationApi}?type=deleteNgo`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          mode: "no-cors",
          body: JSON.stringify({
            id: ngoDeleteID,
            type: "deleteNgo",
          }),
        }
      );
    } catch (error) {
      // Log error if the request fails
      console.error("Error deleting row:", error);
    }
  };
  const handleDeleteRecord = (id) => {
    if (isAdminViewOnly()) {
      alert("You have view-only admin access. Deleting is not permitted.");
      return;
    }
    setOpenDeleteDialog(true);
    setNgoDeleteID(id);
  };
  const handleCloseDeleteDialog = () => {
    setOpenDeleteDialog(false);
  };

  const handleStatusChange = (id, newStatus) => {
    if (isAdminViewOnly()) {
      alert("You have view-only admin access. Editing status is not permitted.");
      return;
    }
    setSelectedStatus(newStatus);
    setNgoIdToChange(id);
    setOpenDialog(true);
  };

  const handleConfirmStatusChange = async (e) => {
    e.stopPropagation();
    if (isAdminViewOnly()) {
      alert("You have view-only admin access. Editing status is not permitted.");
      setOpenDialog(false);
      return;
    }
    const updatedData = ngoData?.map((ngo) =>
      ngo.Id === ngoIdToChange ? { ...ngo, Status: selectedStatus } : ngo
    );
    setNgoData(updatedData);
    setOpenDialog(false); // Close dialog
    setEditStatus(true);

    // Call API to save status
    try {
      const response = await fetch(
        `${process.env.REACT_APP_NgoInformationApi}?type=NGO`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: ngoIdToChange,
            status: selectedStatus,
            type: "NGO",
            ngoType: type,
          }),
        }
      );

      if (response.ok) {
        setEditStatus(prev => !prev);
      } else {
        console.error("Error updating status:", response.statusText);
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleCancelStatusChange = () => {
    setSelectedStatus(null);
    setOpenDialog(false); // Close dialog without changing status
  };

  const filteredData = ngoData?.filter((ngo) => {
    return (
      (searchTerm === "" ||
        ngo.organizationName?.toLowerCase().includes(searchTerm) ||
        ngo.location?.toLowerCase().includes(searchTerm) ||
        ngo.contactNumber?.toString().includes(searchTerm)) &&
      (filters.laptopsRequired === "" ||
        ngo["Laptop require"] === filters.laptopsRequired) &&
      (filters.purpose === "" || (ngo.expectedOutcome || ngo.primaryUse || "").trim() === filters.purpose) &&
      (filters.location === "" || ngo.location === filters.location) &&
      (filters.status === "" || ngo.Status === filters.status) &&
      (filters.donor === "" ||
        parseDonorList(ngo["Doner"]).some(
          (d) => d.toLowerCase() === filters.donor.toLowerCase()
        ))
    );
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset page when rowsPerPage changes
  };

  const paginatedData = (filteredData || []).slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleDonerChange = (id, newDonor) => {
    if (isAdminViewOnly()) {
      alert("You have view-only admin access. Assigning donors is not permitted.");
      return;
    }
    setDonor(newDonor);
    setNgoIdToChange(id);
    setOpen(true); // Open confirmation modal
  };

  const handleDonerConfirm = async () => {
    if (isAdminViewOnly()) {
      alert("You have view-only admin access. Assigning donors is not permitted.");
      setOpen(false);
      return;
    }
    if (ngoIdToChange && donor !== null) {
      await sendToBackend(ngoIdToChange, donor); // Send data to backend
      setNgoData((prev) =>
        prev.map((n) => (n.Id === ngoIdToChange ? { ...n, Doner: donor } : n))
      );
      setDonorSelections((prev) => {
        const next = { ...prev };
        delete next[ngoIdToChange];
        return next;
      });
      setOpen(false);
      setEditStatus((prev) => !prev);
    }
  };

  const sendToBackend = async (id, donorValue) => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_NgoInformationApi}?type=donorUpdate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ id: id, donor: donorValue, type: "donorUpdate" }),
        }
      );
      if (!response.ok) {
        console.error("Failed to update donor:", response.statusText);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 6, mb: 6 }}>
      {ngoData?.length > 0 ? (
        <>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 0 }}>
              All NGOs ({ngoData?.length})
            </Typography>
            {isAdminViewOnly() && (
              <Chip
                label="View-Only Admin Mode"
                size="small"
                variant="outlined"
                sx={{
                  color: "#6c757d",
                  borderColor: "#ced4da",
                  backgroundColor: "#f8f9fa",
                  fontWeight: 500,
                  fontSize: "12px",
                }}
              />
            )}
          </Box>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3} sx={{ mt: 3 }}>
              <TextField
                sx={{
                  width: {
                    lg: "480px",
                    sm: "100%",
                    xs: "100%",
                  },
                }}
                placeholder="Search by Name, Loaction, Contact Number..."
                variant="outlined"
                maxWidth="lg"
                value={searchTerm}
                onChange={handleSearchChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
          </Grid>
          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Box sx={{ display: "flex" }}>
              <FilterListIcon sx={{ mt: 3, ml: 2 }} />
              <Typography sx={classes.filter}>
                Filters
              </Typography>
            </Box>
            <div>
              <FormControl required sx={classes.FormControl}>
                <InputLabel id="demo-simple-select-required-label">
                  Laptops Required
                </InputLabel>
                <Select
                  labelId="demo-simple-select-required-label"
                  id="demo-simple-select-required"
                  label="Laptops Required"
                  value={filters.laptopsRequired}
                  onChange={handleFilterChange}
                  name="laptopsRequired"
                >
                  <MenuItem value="">All</MenuItem>
                  {filterOptions.laptopsRequired.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl required sx={classes.FormControl}>
                <InputLabel id="demo-simple-select-required-label">
                  Purpose
                </InputLabel>
                <Select
                  labelId="demo-simple-select-required-label"
                  id="demo-simple-select-required"
                  label="Purpose"
                  value={filters.purpose}
                  onChange={handleFilterChange}
                  name="purpose"
                >
                  <MenuItem value="">All</MenuItem>
                  {filterOptions.purpose.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl sx={{ ...classes.FormControl, width: "230px" }}>
                <InputLabel id="demo-simple-select-readonly-label">
                  Location of Operation
                </InputLabel>
                <Select
                  label="Location of Operation"
                  labelId="demo-simple-select-readonly-label"
                  id="demo-simple-select-readonly"
                  value={filters.location}
                  onChange={handleFilterChange}
                  name="location"
                >
                  <MenuItem value="">All</MenuItem>
                  {filterOptions.location.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl required sx={classes.FormControl}>
                <InputLabel id="demo-simple-select-required-label">
                  Status
                </InputLabel>
                <Select
                  labelId="demo-simple-select-required-label"
                  id="demo-simple-select-required"
                  label="Status"
                  value={filters.status}
                  onChange={handleFilterChange}
                  name="status"
                >
                  <MenuItem value="">All</MenuItem>
                  {filterOptions.status.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl sx={classes.FormControl}>
                <InputLabel id="donor-filter-label">
                  Donor
                </InputLabel>
                <Select
                  labelId="donor-filter-label"
                  id="donor-filter-select"
                  label="Donor"
                  value={filters.donor}
                  onChange={handleFilterChange}
                  name="donor"
                >
                  <MenuItem value="">All</MenuItem>
                  {(filterOptions.donor || []).map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>
          </Grid>

          <TableContainer
            style={{ border: "none" }}
            sx={{ backgroundColor: "white", mt: 2 }}
          >
            <Table sx={{ border: "none" }}>
              <TableHead sx={{ border: "none" }}>
                <TableRow style={{ border: "none" }}>
                  <TableCell sx={classes.tableHeader}>ID</TableCell>
                  <TableCell sx={classes.tableHeader}>Name</TableCell>
                  <TableCell sx={classes.tableHeader}>
                    Point of Contact
                  </TableCell>
                  <TableCell sx={classes.tableHeader}>Contact Number</TableCell>
                  <TableCell sx={classes.tableHeader}>
                    Laptop Required
                  </TableCell>
                  <TableCell sx={classes.tableHeader}>Location</TableCell>
                  <TableCell sx={{ ...classes.tableHeader, width: "220px" }}>
                    Purpose
                  </TableCell>
                  <TableCell sx={classes.tableHeader}>Type</TableCell>
                  <TableCell sx={classes.tableHeader}>Status</TableCell>
                  <TableCell sx={classes.tableHeader}>Timeline</TableCell>
                  <TableCell sx={classes.tableHeader}>Donor</TableCell>
                  <TableCell sx={classes.tableHeader}></TableCell>
                </TableRow>
              </TableHead>
              <TableBody sx={classes.tablecell}>
                {loading ? (
                  <CircularProgress sx={{ mt: 10, ml: 2, mb: 10 }} size={40} />
                ) : ngoData?.length > 0 ? (
                  paginatedData.map((ngo) => (
                    <TableRow
                      key={ngo.Id}
                      hover
                      sx={classes.tablecell}
                      onClick={(e) => {
                        handleRowClick(ngo.Id);
                      }}
                    >
                      <TableCell sx={classes.tablecell}>{ngo.displayId || ngo.Id}</TableCell>
                      <TableCell sx={classes.tablecell}>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1, justifyContent: "space-between" }}
                        >
                          {ngo.organizationName}
                          {ngo["Ngo Type"] === "1 to many" && (
                            <Box
                              component="span"
                              sx={{
                                backgroundColor: "#FDDED7",
                                color: "#3A3A3A",
                                padding: "2px 8px",
                                borderRadius: "16px",
                                fontSize: "0.75rem",
                                fontWeight: 400,
                                whiteSpace: "nowrap",
                                border: "1px solid #FEE9E9",
                              }}
                            >
                              Large Scale
                            </Box>
                          )}
                        </Box>
                      </TableCell>
                      <TableCell sx={classes.tablecell}>
                        {(ngo.primaryContactName || "").split(" | ")[0]}
                      </TableCell>
                      <TableCell sx={classes.tablecell}>
                        {ngo.contactNumber || (ngo.primaryContactName || "").split(" | ")[1] || ""}
                      </TableCell>
                      <TableCell sx={classes.tablecell}>
                        {ngo["Laptop require"]}
                      </TableCell>
                      <TableCell sx={classes.tablecell}>
                        {ngo.location}
                      </TableCell>
                      <TableCell sx={classes.tablecell}>
                        {ngo.expectedOutcome || ngo.primaryUse || "-"}
                      </TableCell>
                      <TableCell sx={classes.tablecell}>
                        <FormControl fullWidth>
                          <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            value={ngo["Ngo Type"] || typeSelections[ngo.Id] || ""}
                            onChange={(e) => {
                              if (isAdminViewOnly()) return;
                              e.stopPropagation();
                              e.preventDefault();
                              setTypeSelections(prev => ({
                                ...prev,
                                [ngo.Id]: e.target.value
                              }));
                              setType(e.target.value);
                            }}
                            disabled={isAdminViewOnly() || (ngo["Ngo Type"] ? true : false)}
                            IconComponent={
                              isAdminViewOnly() || ngo["Ngo Type"] ? () => null : undefined
                            }
                            sx={{
                              "& .MuiSelect-select": {
                                paddingRight: (isAdminViewOnly() || ngo["Ngo Type"]) ? "14px" : "32px",
                              },
                            }}
                            MenuProps={{
                              container: dialogRef.current,
                            }}
                          >
                            {NgoType.map((option) => (
                              <MenuItem
                                key={option}
                                value={option}
                                onClick={(e) => e.stopPropagation()}
                              >
                                {option}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </TableCell>

                      <TableCell sx={classes.tablecell}>
                        <FormControl fullWidth>
                          <Select
                            disabled={isAdminViewOnly()}
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            value={ngo.Status}
                            onChange={(e) => {
                              if (isAdminViewOnly()) return;
                              e.stopPropagation();
                              e.preventDefault();
                              handleStatusChange(ngo.Id, e.target.value);
                            }}
                            IconComponent={isAdminViewOnly() ? () => null : undefined}
                            MenuProps={{
                              container: dialogRef.current,
                            }}
                          >
                            {filterOptions.status.map((option) => (
                              <MenuItem
                                key={option}
                                value={option}
                                onClick={(e) => e.stopPropagation()}
                              >
                                {/* <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                            <circle cx="4" cy="4" r="4" fill="#FFAD33" />
                          </svg> */}
                                {option}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </TableCell>
                      <TableCell sx={classes.tablecell}>
                        {["Approved", "Dispatched", "Delivered"].includes(ngo.Status) ? (
                          <input
                            type="date"
                            disabled={isAdminViewOnly()}
                            value={ngo.tentative_refurb_completion || ""}
                            onClick={(e) => e.stopPropagation()}
                            onChange={async (e) => {
                              if (isAdminViewOnly()) return;
                              e.stopPropagation();
                              const newDate = e.target.value;
                              setNgoData(prev => prev.map(n => n.Id === ngo.Id ? { ...n, tentative_refurb_completion: newDate } : n));
                              try {
                                await fetch(`${process.env.REACT_APP_NgoInformationApi}?type=NGOTimeline`, {
                                  method: "POST",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify({
                                    id: ngo.Id,
                                    tentative_refurb_completion: newDate,
                                    type: "NGOTimeline"
                                  })
                                });
                              } catch (err) {
                                console.error("Failed to update timeline", err);
                              }
                            }}
                            style={{
                              backgroundColor: isAdminViewOnly() ? "#fafafa" : "#f5f5f5",
                              border: "1px solid #ccc",
                              borderRadius: "4px",
                              padding: "4px 8px",
                              color: isAdminViewOnly() ? "#666" : "#333",
                              fontSize: "14px",
                              outline: "none",
                              cursor: isAdminViewOnly() ? "not-allowed" : "pointer"
                            }}
                          />
                        ) : (
                          <Typography variant="body2" sx={{ color: "text.secondary", pl: 1 }}>
                            -
                          </Typography>
                        )}
                      </TableCell>
                      <>
                        <TableCell sx={classes.tablecell} onClick={(e) => e.stopPropagation()}>
                          <FormControl fullWidth>
                            <Select
                              value={
                                Array.isArray(ngo.laptopDonors) && ngo.laptopDonors.length > 0
                                  ? ngo.laptopDonors[0]
                                  : ""
                              }
                              displayEmpty
                              disabled={!Array.isArray(ngo.laptopDonors) || ngo.laptopDonors.length === 0}
                              renderValue={() =>
                                Array.isArray(ngo.laptopDonors) && ngo.laptopDonors.length > 0
                                  ? ngo.laptopDonors.join(", ")
                                  : ""
                              }
                              onChange={(e) => {
                                e.stopPropagation();
                                e.preventDefault();
                              }}
                            >
                              {(ngo.laptopDonors || []).map((option) => (
                                <MenuItem key={option} value={option} onClick={(e) => e.stopPropagation()}>
                                  {option}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </TableCell>
                      </>
                      <TableCell sx={{ border: "none" }}>
                        {!isAdminViewOnly() && (
                          <IconButton
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteRecord(ngo.Id);
                            }}
                          >
                            <DeleteIcon sx={{ color: "#BDBDBD" }} />
                          </IconButton>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={9} sx={{ textAlign: "center" }}>
                      No data available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <Divider />
          <TablePagination
            sx={{ mt: 3, mb: 8 }}
            rowsPerPageOptions={[10, 25, 100]}
            component="div"
            count={(filteredData || []).length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </>
      ) : (
        <>
          <Typography variant="h6" gutterBottom>
            All NGOs
          </Typography>
          <Container maxWidth="sm" sx={{ mt: 10, textAlign: "center" }}>
            <Box
              component="img"
              src={patientImg}
              alt="No Data Illustration"
              sx={{ width: 200, mb: 2 }}
            />
            <Typography variant="body1" color="textSecondary">
              Hi! Details of NGOs interested in receiving laptops through Sama
              will appear here as they fill up the laptop request form.
            </Typography>
          </Container>
        </>
      )}
      <Dialog
        open={openDialog}
        onClose={handleCancelStatusChange}
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-description"
        ref={dialogRef}
      >
        <DialogTitle id="confirm-dialog-title">
          Confirm Status Change
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="confirm-dialog-description">
            Are you sure you want to change the status to "{selectedStatus}"?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelStatusChange} color="primary">
            Cancel
          </Button>
          <Button onClick={handleConfirmStatusChange} color="primary" autoFocus>
            Approve
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={open}
        onClose={() => {
          setDonorSelections((prev) => {
            const next = { ...prev };
            delete next[ngoIdToChange];
            return next;
          });
          setOpen(false);
        }}
      >
        <DialogTitle>Confirm Selection</DialogTitle>
        <DialogContent>
          {donor
            ? `Are you sure you want to assign "${donor}" as the donor?`
            : "Are you sure you want to clear the assigned donor(s)?"}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setDonorSelections((prev) => {
                const next = { ...prev };
                delete next[ngoIdToChange];
                return next;
              });
              setOpen(false);
            }}
          >
            Cancel
          </Button>
          <Button onClick={handleDonerConfirm} color="primary">
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
      <DeleteDialog
        open={openDeleteDialog}
        handleClose={handleCloseDeleteDialog}
        handleDelete={handleDelete}
      />
    </Container>
  );
};
export default AdminNgo;
