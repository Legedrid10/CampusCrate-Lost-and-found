// src/pages/Dashboard.js
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Tabs, Tab, Box, Grid, TextField, MenuItem, FormControl, InputLabel, Select, Typography, CircularProgress,Button,Card,CardContent,Stack,Dialog,DialogActions,DialogTitle,DialogContent} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ItemCard from '../components/items/ItemCard';

const Dashboard = () => {
    const [items, setItems] = useState([]);
    const [myListedItems, setMyListedItems] = useState([]);  // State for the current user's listed items
    const [myClaims, setMyClaims] = useState([]);  // State to hold user's claims
    const [loading, setLoading] = useState(true);
    const [openEditDialog, setOpenEditDialog] = useState(false);
    const [tabValue, setTabValue] = useState('found');
    const [editClaim, setEditClaim] = useState(null);
    const [claimAnswer, setClaimAnswer] = useState('');
    const [category, setCategory] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [message, setMessage] = useState('');



    return (
 <Box>
            <Typography variant="h3" component="h1" gutterBottom textAlign="center">
                Lost & Found Dashboard
            </Typography>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs value={tabValue} onChange={handleTabChange} centered>
                    <Tab label="🔍 Found Items" value="found" />
                    <Tab label="❓ Lost Items" value="lost" />
                    <Tab label="📋 My Listed Items" value="my-listed-items" />  
                    <Tab label="📋 My Claims" value="my-claims" /> 
                </Tabs>
            </Box>

            {tabValue === 'my-listed-items' ? (
                // Display user's listed items
                <Grid container spacing={3}>
                    {myListedItems.length > 0 ? (
                        myListedItems.map(item => (
                            <Grid item xs={12} sm={6} md={4} key={item._id}>
                                <ItemCard item={item} />
                            </Grid>
                        ))
                    ) : (
                        <Typography textAlign="center" color="text.secondary" mt={10}>
                            You haven't listed any items yet.
                        </Typography>
                    )}
                </Grid>
            ) : tabValue == "my-claims"? (
                <Grid container spacing={3}>
                    {myClaims.length > 0 ? (
                        myClaims.map((claim) => (
                            
                            <Grid item xs={12} sm={6} md={4} key={claim._id}>
        <Card sx={{ p: 2, borderRadius: 2, boxShadow: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              {claim.itemId?.title || 'Untitled'}
            </Typography>

            <Typography variant="body2" color="text.secondary" gutterBottom>
              Description: {claim.itemId?.description || 'N/A'}
            </Typography>

            <Typography variant="body2" color="text.secondary" gutterBottom>
              Message: {claim.message}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Status: <strong>{claim.status}</strong>
            </Typography>

            <Stack direction="row" spacing={2} mt={2}>
              <Button
                variant="contained"
                color="primary"
                onClick={() => handleEditClaim(claim)}
              >
                Edit
              </Button>
              <Button
                variant="outlined"
                color="error"
                onClick={() => handleDeleteClaim(claim._id)}
              >
                Delete
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Grid>
                        ))
                    ) : (
                        <Typography>No claims found.</Typography>
                    )}

                    </Grid>
                
            ):
            
            
            (
                <>
                    <Grid container spacing={2} sx={{ mb: 4 }} alignItems="center">
                        <Grid item xs={12} md={8}>
                            <TextField
                                fullWidth
                                variant="outlined"
                                label="Search by title, description..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                InputProps={{
                                    startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                                }}
                            />
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <FormControl fullWidth>
                                <InputLabel>Category</InputLabel>
                                <Select
                                    value={category}
                                    label="Category"
                                    onChange={(e) => setCategory(e.target.value)}
                                >
                                    {categories.map(cat => (
                                        <MenuItem key={cat} value={cat.toLowerCase()}>{cat}</MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>

                    {loading ? (
                        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
                            <CircularProgress />
                        </Box>
                    ) : (
                        <>
                            {items.length > 0 ? (
                                <Grid container spacing={3}>
                                    {items.map(item => (
                                        <Grid item xs={12} sm={6} md={4} key={item._id}>
                                            <ItemCard item={item} />
                                        </Grid>
                                    ))}
                                </Grid>
                            ) : (
                                <Typography textAlign="center" color="text.secondary" mt={10}>
                                    No {tabValue} items match your criteria.
                                </Typography>
                            )}
                        </>
                    )}
                </>
            )}

         <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)}>
                <DialogTitle>Edit Claim</DialogTitle>
                <DialogContent>
                    <TextField
                        fullWidth
                        label="Claim Answer"
                        value={claimAnswer}
                        onChange={(e) => setClaimAnswer(e.target.value)}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        sx={{ mb: 2 }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenEditDialog(false)}>Cancel</Button>
                    <Button onClick={handleEditSubmit}>Submit</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Dashboard;