import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Button,
  Avatar,
  Grid,
  Container,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
  Menu,
  MenuItem,
  Divider,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import { Filter, ChevronDown, X, Building, Download } from "lucide-react";
import { Business, LocationOn } from '@mui/icons-material';
import ComputerIcon from "@mui/icons-material/Computer";
import DownloadIcon from "@mui/icons-material/Download";
import RmsDetailsModal from "../../components/RmsDetailsModal/RmsDetailsModal";


const Ngopartner = () => {
  const navigate = useNavigate();

  const [ngoPartner, setNgoPartner] = useState([]);
  const [filteredNgoPartner, setFilteredNgoPartner] = useState([]);
  const [visibleCount, setVisibleCount] = useState(4);
  const [expandedCard, setExpandedCard] = useState(null);
  const [activeType, setActiveType] = useState(null);
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [selectedOrganization, setSelectedOrganization] = useState( null);
  const [uniqueOrganizations, setUniqueOrganizations] = useState([]);
  const [rmsDetailsOpen, setRmsDetailsOpen] = useState(false);
  const [selectedRmsLaptop, setSelectedRmsLaptop] = useState(null);

  const NgoDetails = JSON.parse(localStorage.getItem("_AuthSama_")) || [];
  const userRoleStr = NgoDetails?.[0]?.role || "";
  const donorOrgName = NgoDetails?.[0]?.Doner || null;
  const isAdmin = userRoleStr.includes("admin");
  const isDoner = userRoleStr.includes("doner");


  useEffect(() => {
        if (isDoner) {
          navigate("/donorcsr/partners", { replace: true });
        }
      }, [isDoner, navigate]);
    
      // Set selected org
      useEffect(() => {
        if (isDoner && donorOrgName) {
          setSelectedOrganization(donorOrgName);
        }
      }, [donorOrgName, isDoner]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [laptopRes, ngoRes, userRes, preRes] = await Promise.all([
          fetch(`${process.env.REACT_APP_LaptopAndBeneficiaryDetailsApi}?type=getLaptopData&fields=ID,Manufacturer%20Model,Status,Working,Allocated%20To,Donor%20Company%20Name,Last%20Delivery%20Date`),
          fetch(`${process.env.REACT_APP_NgoInformationApi}?type=registration`),
          fetch(`${process.env.REACT_APP_LaptopAndBeneficiaryDetailsApi}?type=getUserData`),
          fetch(`${process.env.REACT_APP_LaptopAndBeneficiaryDetailsApi}?type=getpre`)
        ]);

        const [laptopJson, ngoJson, userJson, preJson] = await Promise.all([
          laptopRes.json(),
          ngoRes.json(),
          userRes.json(),
          preRes.json()
        ]);

        const laptopRows = Array.isArray(laptopJson) ? laptopJson : (laptopJson?.data || []);
        const userRows = Array.isArray(userJson) ? userJson : (userJson?.data || []);
        const preRows = Array.isArray(preJson) ? preJson : (preJson?.data || []);

        const approved = ngoJson.data?.filter((ngo) => 
          ["Approved", "Delivered", "Dispatched"].includes(ngo.Status)
        ) || [];
        function parseDate(dateStr) {
          if (!dateStr) return null;

          const iso = Date.parse(dateStr);
          if (!isNaN(iso)) return new Date(iso);

          const parts = dateStr.split(/[-/ :]/);
          if (parts.length >= 3) {
            const [d, m, y, hh = 0, mm = 0, ss = 0] = parts.map((p) => parseInt(p, 10));
            return new Date(y, m - 1, d, hh, mm, ss);
          }
          return null;
        }

        const partners = approved.map((ngo) => {
          const ngoNameKey = String(ngo.organizationName || "").trim().toLowerCase();
          const laptopsAllocated = laptopRows.filter(
            (laptop) =>
              String(laptop["Allocated To"] || "").trim().toLowerCase() === ngoNameKey
          );

          const beneficiariesFromUserData = userRows.filter(
            (user) =>
              String(user.Ngo).trim() === String(ngo.Id).trim() ||
              String(user.ngoId).trim() === String(ngo.Id).trim()
          );

          const allocatedCount = laptopsAllocated.length;
          const approvedCount = parseInt(ngo.approved_quantity, 10) || 0;
          const requestedCount = parseInt(ngo["Laptop require"], 10) || 0;
          const statusNorm = String(ngo.Status || "").trim().toLowerCase();
          const effectiveLaptopCount =
            statusNorm === "approved"
              ? (approvedCount > 0 ? Math.max(allocatedCount, approvedCount) : (allocatedCount > 0 ? allocatedCount : requestedCount))
              : (allocatedCount > 0 ? allocatedCount : (approvedCount || requestedCount));

          // Use beneficiary count shared by the NGO while filing the form (without '+'); otherwise fall back to 1:19 ratio
          const rawShared = ngo.beneficiariesCount ?? ngo.beneficiaries_count;
          const sharedStr = rawShared !== null && rawShared !== undefined ? String(rawShared).trim() : "";
          const cleanedNumMatch = sharedStr.match(/^(\d[\d,]*)\s*\+?$/);
          const parsedSharedNum = cleanedNumMatch ? parseInt(cleanedNumMatch[1].replace(/,/g, ""), 10) : 0;

          let totalBeneficiariesCount;
          if (parsedSharedNum > 0) {
            totalBeneficiariesCount = parsedSharedNum.toLocaleString("en-IN");
          } else {
            const beneficiariesFromPreData = preRows
              .filter((preItem) => String(preItem.NgoId).trim() === String(ngo.Id).trim())
              .reduce((total, preItem) => total + (parseInt(preItem["Number of student"], 10) || 0), 0);
            const recordedCount = beneficiariesFromUserData.length + beneficiariesFromPreData;
            totalBeneficiariesCount = recordedCount > 0
              ? recordedCount.toLocaleString("en-IN")
              : (effectiveLaptopCount * 19).toLocaleString("en-IN");
          }

          const deliveries = laptopsAllocated
            .filter((laptop) => laptop["Last Delivery Date"])
            .map((laptop) => parseDate(laptop["Last Delivery Date"]))
            .filter((d) => d !== null);

          let lastDelivery =
            deliveries.length > 0 ? new Date(Math.max(...deliveries)) : null;

          if (!lastDelivery) {
            const statusNorm = String(ngo.Status || "").trim().toLowerCase();
            if (statusNorm === "delivered" || statusNorm === "dispatched") {
              lastDelivery = parseDate(ngo.delivery_date) || parseDate(ngo.dispatch_date);
            }
          }

          return {
            id: ngo.Id,
            name: ngo.organizationName,
            donor: ngo.Doner || "Unknown Donor",
            status: ngo.Status,
            location: ngo.location || "Unknown",
            laptops: laptopsAllocated,
            laptopsCount: effectiveLaptopCount,
            beneficiaries: beneficiariesFromUserData,
            beneficiariesCount: totalBeneficiariesCount,
            lastDelivery: lastDelivery
              ? lastDelivery.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              })
              : "N/A",
          };
        });
        setNgoPartner(partners);
        setFilteredNgoPartner(partners);

        // collect donor names for dropdown (splitting multi-donor strings)
        const orgs = [
          ...new Set(
            partners.flatMap((partner) =>
              String(partner.donor || "")
                .split(",")
                .map((d) => d.trim())
                .filter((d) => d && d !== "Unknown Donor")
            )
          ),
        ].sort();
        setUniqueOrganizations(orgs);

      } catch (err) {
        console.error("Error fetching NGO partner data:", err);
      }
    };

    fetchData();
  }, []);

  //Filter NGO partners by selected organization (matches either NGO's assigned donor or laptops donated by that donor)
  useEffect(() => {
    if (selectedOrganization) {
      const targetDonor = selectedOrganization.trim().toLowerCase();
      const filtered = ngoPartner.filter((partner) => {
        const ngoDonorMatch = String(partner.donor || "")
          .split(",")
          .some((d) => d.trim().toLowerCase() === targetDonor);
        const laptopDonorMatch = (partner.laptops || []).some(
          (lap) => String(lap["Donor Company Name"] || "").trim().toLowerCase() === targetDonor
        );
        return ngoDonorMatch || laptopDonorMatch;
      });
      setFilteredNgoPartner(filtered);
    } else {
      setFilteredNgoPartner(ngoPartner);
    }

    setVisibleCount(4);
    setExpandedCard(null);
  }, [selectedOrganization, ngoPartner]);

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  const handleToggle = (id, type) => {
    if (expandedCard === id && activeType === type) {
      setExpandedCard(null);
      setActiveType(null);
    } else {
      setExpandedCard(id);
      setActiveType(type);
      setPage(0);
    }
  };

  const handleFilterClick = (event) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

  const handleOrganizationSelect = (org) => {
    setSelectedOrganization(org);
    handleFilterClose();

    navigate(`/donorcsr/partners`, { replace: true });
  };

  const handleClearFilter = () => {
    setSelectedOrganization(null);
    handleFilterClose();

    navigate(`/donorcsr/partners`, { replace: true });
  };
  const handleExport = () => {
    // Use filtered data for export if a filter is applied
    const dataToExport = selectedOrganization ? filteredNgoPartner : ngoPartner;

    let csvContent = "data:text/csv;charset=utf-8,";

    dataToExport.forEach(partner => {
      csvContent += `\n${partner.name} - Laptop Data\n`;
      csvContent += "Laptop ID,Manufacturer Model,Status,Working\n";
      partner.laptops.forEach(item => {
        csvContent += `${item.ID},${item["Manufacturer Model"]},${item.Status},${item.Working ? "Yes" : "No"}\n`;
      });

      csvContent += `\n${partner.name} - Beneficiary Data\n`;
      csvContent += "NGO,Status,Laptop Assigned\n";
      partner.beneficiaries.forEach(item => {
        csvContent += `${item.Ngo},${item.status},${item["Laptop Assigned"]}\n`;
      });

      csvContent += "\n";
    });

    const blob = new Blob([decodeURIComponent(encodeURI(csvContent))], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "NGO_Laptop_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  const [page, setPage] = useState(0);
  const rowsPerPage = 10;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleRmsDetailsClick = (laptop) => {
    setSelectedRmsLaptop(laptop);
    setRmsDetailsOpen(true);
  };
  const handleRmsDetailsClose = () => {
    setRmsDetailsOpen(false);
    setSelectedRmsLaptop(null);
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          px: 2,
          py:2,
          borderBottom: "1px solid #eee",
          gap: 2,
        }}
      >
        {/* Left Section */}
        <Box display="flex" alignItems="center" gap={1.5}>
          <Box
            sx={{
              backgroundColor: "#4CAF50",
              color: "white",
              p: 1,
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ComputerIcon fontSize="small" />
          </Box>
          <Box>
            <Typography variant="subtitle1" fontWeight="bold" color="black">
              Corporate CSR Dashboard
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Laptop Donation Impact Tracking
            </Typography>
          </Box>
        </Box>

        {/* Right Section */}
        <Box sx={{
          display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: { xs: "flex-start", sm: "center" }, gap: 1.5,
          mt: { xs: 2, sm: 0 },
        }}>
          {isAdmin && selectedOrganization && (
            <Chip
              label={selectedOrganization}
              variant="outlined"
              size="small"
              onDelete={handleClearFilter}
              deleteIcon={<X size={14} />}
              sx={{
                maxWidth: 200,
                "& .MuiChip-label": {
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                },
              }}
            />
          )}

          {isAdmin && (
            <Button
              variant="outlined"
              startIcon={<Filter size={16} />}
              endIcon={<ChevronDown size={16} />}
              onClick={handleFilterClick}
              sx={{
                textTransform: "none",
                fontSize: 14,
                px: 2,
                py: 1,
                borderColor: "#e0e0e0",
                color: "#666",
              }}
            >
              Filter by Donor
            </Button>
          )}
          <Typography variant="body2" color="text.secondary">
            Corporate Partner
          </Typography>
          <Button
            variant="contained"
            color="primary"
            startIcon={<DownloadIcon />}
            sx={{ borderRadius: "10px", textTransform: "none" }}
            onClick={handleExport}
          >
            Export Report
          </Button>

          {/* Filter Dropdown Menu */}
          <Menu
            anchorEl={filterAnchorEl}
            open={Boolean(filterAnchorEl)}
            onClose={handleFilterClose}
            PaperProps={{
              sx: {
                maxHeight: 300,
                width: 280,
                mt: 1,
                boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                border: "1px solid #e0e0e0",
              },
            }}
          >
            <MenuItem onClick={handleClearFilter} sx={{ py: 1.5 }}>
              <ListItemIcon>
                <X size={18} />
              </ListItemIcon>
              <ListItemText
                primary="Clear Filter"
                primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }}
              />
            </MenuItem>
            <Divider />
            {uniqueOrganizations.map((org) => (
              <MenuItem
                key={org}
                onClick={() => handleOrganizationSelect(org)}
                selected={selectedOrganization === org}
                sx={{ py: 1.5 }}
              >
                <ListItemIcon>
                  <Building size={18} />
                </ListItemIcon>
                <ListItemText
                  primary={org}
                  primaryTypographyProps={{
                    fontSize: 14,
                    fontWeight: selectedOrganization === org ? 600 : 400,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                />
              </MenuItem>
            ))}
          </Menu>
        </Box>
      </Box>

      {/* NGO Partners */}
      <Container maxWidth="xl" sx={{ py: 3, bgcolor: '#f9f9f9' }}>
        <Box
          sx={{
            mb: 3,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#333' }}>
            NGO Partners
            {isAdmin && selectedOrganization && (
              <Chip
                label={`Filtered: ${selectedOrganization}`}
                size="small"
                variant="outlined"
                sx={{ ml: 2 }}
              />
            )}
          </Typography>
          <Box display="flex" alignItems="center" gap={2}>
            <Typography variant="body2" sx={{ color: '#666', fontSize: '14px' }}>
              {filteredNgoPartner.length} of {ngoPartner.length} organizations
            </Typography>
            {/* <Button
              variant="contained"
              color="primary"
              startIcon={<DownloadIcon />}
              sx={{ borderRadius: "10px", textTransform: "none" }}
              onClick={handleExport}
            >
              Export Report
            </Button> */}
          </Box>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {filteredNgoPartner.slice(0, visibleCount).map((partner) => (
            <Card key={partner.id} sx={{ border: '1px solid #e0e0e0', borderRadius: 2 }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Avatar sx={{ bgcolor: '#e3f2fd', width: 48, height: 48 }}>
                      <Business sx={{ color: '#1976d2', fontSize: 24 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {partner.name}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <LocationOn sx={{ fontSize: 16, color: '#666' }} />
                        <Typography variant="body2" sx={{ color: '#666' }}>
                          {partner.location}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                  <Chip
                    label={partner.status}
                    color={["Approved", "Delivered", "Dispatched"].includes(partner.status) ? "success" : "warning"}
                    variant="outlined"
                  />
                </Box>

                <Grid container spacing={4}>
                  <Grid item xs={4} textAlign="center">
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      sx={{
                        cursor: "pointer",
                        color: expandedCard === partner.id && activeType === "laptops" ? "green" : "inherit"
                      }}
                      onClick={() => handleToggle(partner.id, "laptops")}
                    >
                      {(partner.laptopsCount ?? partner.laptops.length).toLocaleString("en-IN")}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">Laptops</Typography>
                  </Grid>
                  <Grid item xs={4} textAlign="center">
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      sx={{
                        cursor: "pointer",
                        color: expandedCard === partner.id && activeType === "beneficiaries" ? "green" : "inherit"
                      }}
                      // onClick={() => handleToggle(partner.id, "beneficiaries")}
                    >
                      {partner.beneficiariesCount}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">Beneficiaries</Typography>
                  </Grid>
                  <Grid item xs={4} textAlign="center">
                    <Typography variant="body2">{partner.lastDelivery}</Typography>
                    <Typography variant="body2" color="text.secondary">Last delivery</Typography>
                  </Grid>
                </Grid>
                {expandedCard === partner.id && (
                  <Box mt={3}>
                    <Typography variant="h6" gutterBottom>
                      {activeType === "laptops"
                        ? `${partner.name} - Laptop Data`
                        : `${partner.name} - Beneficiary Data`}
                    </Typography>

                    <Table size="small">
                      <TableHead>
                        {activeType === "laptops" ? (
                          <TableRow>
                            <TableCell sx={{ fontWeight: "bold" }}>Laptop ID</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Manufacturer Model</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Working</TableCell>
                            {/* <TableCell sx={{ fontWeight: "bold" }}>RMS Details</TableCell> */}
                          </TableRow>
                        ) : (
                          // <TableRow>
                          //   <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
                          //   <TableCell sx={{ fontWeight: "bold" }}>Occupation</TableCell>
                          //   <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                          //   <TableCell sx={{ fontWeight: "bold" }}>Laptop Assigned</TableCell>
                          // </TableRow>
                          null
                        )}
                      </TableHead>

                      <TableBody>
                        {activeType === "laptops"
                          ? partner.laptops
                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            .map((item, index) => (
                              <TableRow key={index}>
                                <TableCell>{item.ID}</TableCell>
                                <TableCell>{item["Manufacturer Model"]}</TableCell>
                                <TableCell>{item.Status}</TableCell>
                                <TableCell>{item.Working ? "Yes" : "No"}</TableCell>
                                {/* <TableCell>
                                  <Button
                                    variant="contained"
                                    size="small"
                                    onClick={() => handleRmsDetailsClick(item)}
                                    sx={{
                                      backgroundColor: "#1976d2",
                                      color: "white",
                                      textTransform: "none",
                                      borderRadius: "6px",
                                      fontSize: "12px",
                                      padding: "6px 12px",
                                      "&:hover": {
                                        backgroundColor: "#1565c0",
                                      }
                                    }}
                                  >
                                    View Details
                                  </Button>
                                </TableCell> */}
                              </TableRow>
                            ))
                          : null
                          // partner.beneficiaries
                          //   .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                          //   .map((item, index) => (
                              // <TableRow key={index}>
                              //   <TableCell>{item.name}</TableCell>
                              //   <TableCell>{item.Occupation}</TableCell>
                              //   <TableCell>{item.status}</TableCell>
                              //   <TableCell>{item["Laptop Assigned"]}</TableCell>
                              // </TableRow>
            
                            // ))
                            }
                      </TableBody>
                    </Table>
                    <TablePagination
                      component="div"
                      count={
                        activeType === "laptops"
                          ? partner.laptops.length
                          : partner.beneficiaries.length
                      }
                      page={page}
                      onPageChange={handleChangePage}
                      rowsPerPage={rowsPerPage}
                      rowsPerPageOptions={[10]}
                    />

                  </Box>
                )}
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Show More Button */}
        {visibleCount < filteredNgoPartner.length && (
          <Box textAlign="center" mt={3}>
            <Button variant="outlined" onClick={handleShowMore}>
              Show More
            </Button>
          </Box>
        )}

        {/* No results message */}
        {filteredNgoPartner.length === 0 && (
          <Box textAlign="center" mt={3}>
            <Typography variant="body1" color="text.secondary">
              No NGO partners found for the selected organization.
            </Typography>
          </Box>
        )}
      </Container>

      {/* RMS Details Modal */}
      <RmsDetailsModal
        open={rmsDetailsOpen}
        onClose={handleRmsDetailsClose}
        laptopData={selectedRmsLaptop}
      />
    </>
  );
};

export default Ngopartner;
