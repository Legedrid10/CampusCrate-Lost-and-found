// src/pages/Admin/AdminDashboard.js
import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Tabs, Tab, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip, IconButton, CircularProgress,Button } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import DeleteIcon from '@mui/icons-material/Delete';
import BlockIcon from '@mui/icons-material/Block';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

const AdminDashboard = () => {
    const [tabValue, setTabValue] = useState(0);
    const [items, setItems] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reports, setReports] = useState([]);
   // const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    return (
        <Box>
            <Typography variant="h3" component="h1" gutterBottom>Admin Dashboard</Typography>
            <Tabs value={tabValue} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tab label={`Pending Items (${pendingItems.length})`} />
                <Tab label="All Approved Items" />
                <Tab label="Manage Users" />
                <Tab label = "Reports from Users"/>
            </Tabs>
            <TabPanel value={tabValue} index={0}>
                <ItemTable items={pendingItems} onApprove={handleApproveItem} onDelete={handleDeleteItem} />
            </TabPanel>
            <TabPanel value={tabValue} index={1}>
                <ItemTable items={approvedItems} onDelete={handleDeleteItem} />
            </TabPanel>
            <TabPanel value={tabValue} index={2}>
                <UserTable users={users} onToggleBlock={handleToggleBlockUser} />
            </TabPanel>

                  <TabPanel value={tabValue} index={3}>
        <ReportsTable reports={reports} onUpdateStatus={handleUpdateStatus} />
      </TabPanel>

              {/* <Typography variant="h3" component="h1" gutterBottom>
        Admin Dashboard - Abuse Reports
      </Typography>
      
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Item Title</TableCell>
              <TableCell>Reported By</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {reports.map((report) => (
              <TableRow key={report._id}>
                <TableCell>{report.itemId.title}</TableCell>
                <TableCell>{report.reportedBy.name}</TableCell>
                <TableCell>{report.description}</TableCell>
                <TableCell>
                  <Chip label={report.status} color={report.status === 'resolved' ? 'success' : 'warning'} />
                </TableCell>
                <TableCell>
                  <Button 
                    onClick={() => handleUpdateStatus(report._id, 'reviewed')} 
                    variant="outlined" 
                    color="primary" 
                    sx={{ mr: 1 }}
                    disabled={report.status !== 'pending'}
                  >
                    Mark as Reviewed
                  </Button>
                  <Button 
                    onClick={() => handleUpdateStatus(report._id, 'resolved')} 
                    variant="outlined" 
                    color="success"
                    disabled={report.status !== 'reviewed'}
                  >
                    Mark as Resolved
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer> */}




        </Box>
    );
};

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ p: { xs: 1, sm: 3 } }}>{children}</Box>}
    </div>
  );
}

const ItemTable = ({ items, onApprove, onDelete }) => (
    <TableContainer component={Paper}>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>Title</TableCell><TableCell>Type</TableCell><TableCell>Posted By</TableCell><TableCell>Status</TableCell><TableCell align="right">Actions</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {items.map(item => (
                    <TableRow key={item._id}>
                        <TableCell>{item.title}</TableCell>
                        <TableCell><Chip label={item.type} size="small" color={item.type === 'lost' ? 'error' : 'secondary'} /></TableCell>
                        <TableCell>{item.postedBy?.name || 'N/A'}</TableCell>
                        <TableCell><Chip label={item.isApproved ? item.status : 'Pending'} size="small" /></TableCell>
                        <TableCell align="right">
                            {!item.isApproved && onApprove && <IconButton color="success" onClick={() => onApprove(item._id)}><CheckIcon /></IconButton>}
                            {onDelete && <IconButton color="error" onClick={() => onDelete(item._id)}><DeleteIcon /></IconButton>}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    </TableContainer>
);

const UserTable = ({ users, onToggleBlock }) => (
    <TableContainer component={Paper}>
        <Table>
            <TableHead><TableRow><TableCell>Name</TableCell><TableCell>Email</TableCell><TableCell>Role</TableCell><TableCell>Status</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
            <TableBody>
                {users.map(user => (
                    <TableRow key={user._id}>
                        <TableCell>{user.name}</TableCell><TableCell>{user.email}</TableCell>
                        <TableCell><Chip label={user.role} size="small" color={user.role === 'admin' ? 'primary' : 'default'} /></TableCell>
                        <TableCell><Chip label={user.isBlocked ? 'Blocked' : 'Active'} size="small" color={user.isBlocked ? 'error' : 'success'} /></TableCell>
                        <TableCell align="right">
                            {user.role !== 'admin' && (
                                <IconButton onClick={() => onToggleBlock(user._id)}>
                                    {user.isBlocked ? <CheckCircleOutlineIcon color="success" /> : <BlockIcon color="error" />}
                                </IconButton>
                            )}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    </TableContainer>
);

//Added
// const ReportsTable = ({ reports, onUpdateStatus }) => (
//   <TableContainer component={Paper}>
//     <Table>
//       <TableHead>
//         <TableRow>
//           <TableCell>Item Title</TableCell>
//           <TableCell>Reported By</TableCell>
//           <TableCell>Description</TableCell>
//           <TableCell>Status</TableCell>
//           <TableCell>Actions</TableCell>
//         </TableRow>
//       </TableHead>
//       <TableBody>
//         {reports.map((report) => (
//           <TableRow key={report._id}>
//             <TableCell>{report.itemId?.title || 'N/A'}</TableCell>
//             <TableCell>{report.reportedBy?.name || 'N/A'}</TableCell>
//             <TableCell>{report.description}</TableCell>
//             <TableCell>
//               <Chip
//                 label={report.status}
//                 color={
//                   report.status === 'resolved'
//                     ? 'success'
//                     : report.status === 'reviewed'
//                     ? 'primary'
//                     : 'warning'
//                 }
//               />
//             </TableCell>
//             <TableCell>
//               <Button
//                 onClick={() => onUpdateStatus(report._id, 'reviewed')}
//                 variant="outlined"
//                 color="primary"
//                 sx={{ mr: 1 }}
//                 disabled={report.status !== 'pending'}
//               >
//                 Mark as Reviewed
//               </Button>
//               <Button
//                 onClick={() => onUpdateStatus(report._id, 'resolved')}
//                 variant="outlined"
//                 color="success"
//                 disabled={report.status !== 'reviewed'}
//               >
//                 Mark as Resolved
//               </Button>
//             </TableCell>
//           </TableRow>
//         ))}
//       </TableBody>
//     </Table>
//   </TableContainer>
// );
const ReportsTable = ({ reports, onUpdateStatus }) => (
  <TableContainer component={Paper}>
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Item Title</TableCell>
          <TableCell>Reported By</TableCell>
          <TableCell>Description</TableCell>
          <TableCell>Status</TableCell>
          <TableCell>Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {reports.map((report) => (
          <TableRow key={report._id}>
            <TableCell>{report.itemId?.title || 'N/A'}</TableCell>
            <TableCell>{report.reportedBy?.name || 'N/A'}</TableCell>
            <TableCell>{report.description}</TableCell>
            <TableCell>
              <Chip
                label={report.status}
                color={
                  report.status === 'resolved'
                    ? 'success'
                    : report.status === 'reviewed'
                    ? 'primary'
                    : 'warning'
                }
              />
            </TableCell>
            <TableCell>
              <Button
                onClick={() => onUpdateStatus(report._id, 'reviewed')}
                variant="outlined"
                color="primary"
                sx={{ mr: 1 }}
                disabled={report.status !== 'pending'}
              >
                Mark as Reviewed
              </Button>
              <Button
                onClick={() => onUpdateStatus(report._id, 'resolved')}
                variant="outlined"
                color="success"
                disabled={report.status !== 'reviewed'}
              >
                Mark as Resolved
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);
export default AdminDashboard;