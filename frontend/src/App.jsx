import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Box from "@mui/material/Box";

import Navbar from "./components/Admin/Navbar";
import Sidebar from "./components/Admin/Sidebar";
import Recruiters from "./pages/Admin/Recuriters";
import Jobs from "./pages/Admin/Jobs";
import Dashboard from "./pages/Admin/Dashboard";
import Users from "./pages/Admin/Users";
import AppliedJobs from "./pages/Admin/AppliedJobs";
import ContactUs from "./pages/Admin/ContactUs";

import PublicNavbar from "./components/Public/Navbar";
import PublicFooter from "./components/Public/Footer";
import PublicHome from "./pages/Public/Home";
import PublicJobs from "./pages/Public/Jobs";
import PublicAbout from "./pages/Public/About";
import PublicContact from "./pages/Public/Contact";
import PublicLogin from "./pages/Public/Login";
import PublicUser from "./pages/Public/UseRegister";
import PublicRegister from "./pages/Public/RecruiterRegister";

import RecruiterNavbar from "./components/Recuriter/Navbar";
import RecruiterSidebar from "./components/Recuriter/Sidebar";
import RecruiterDashboard from "./pages/Recuriter/Dashboard";
import RecruiterJobs from "./pages/Recuriter/Jobs";
import RecruiterCandidates from "./pages/Recuriter/Candidates"
import RecruiterProfile from "./pages/Recuriter/Profile"



import UserNavbar from "./components/User/Navbar";
import UserSidebar from "./components/User/Sidebar";
import UserDashboard from "./pages/User/Dashboard";
import UserJobs from "./pages/User/Jobs";
import UserApplications from "./pages/User/Applications";
import UserProfile from "./pages/User/Profile";
import UserJobDetails from "./pages/User/JobDetails";


function AdminLayout() {
  const role = localStorage.getItem("userRole");
  if (role !== "ADMIN") return <Navigate to="/main/login" replace />;

  return (
    <Box sx={{ display: "flex" }}>
      <Navbar />
      <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          width: "calc(100% - 240px)",
          overflowX: "hidden",
          background:
            "linear-gradient(180deg, #f8fafc 0%, #ffffff 42%, #eef2f7 100%)",
          minHeight: "100vh",
          mt: "72px",
          p: { xs: 2.5, md: 4, lg: 5 },
        }}
      >
        <Routes>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="recruiters" element={<Recruiters />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="users" element={<Users />} />
          <Route path="appliedjobs" element={<AppliedJobs />} />
          <Route path="contactus" element={<ContactUs />} />
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </Box>
    </Box>
  );
}

function RecruiterLayout() {
  return (
    <Box sx={{ display: "flex" }}>
      <RecruiterNavbar />
      <RecruiterSidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          width: "calc(100% - 240px)",
          overflowX: "hidden",
          background:
            "linear-gradient(180deg, #f8fafc 0%, #ffffff 42%, #eef2f7 100%)",
          minHeight: "100vh",
          mt: "72px",
          p: { xs: 2.5, md: 4, lg: 5 },
        }}RecruiterProfile
      >
        <Routes>
          <Route path="dashboard" element={<RecruiterDashboard />} />
          <Route path="jobs" element={<RecruiterJobs />} />
          <Route path="candidates" element={<RecruiterCandidates/>}/>
          <Route path="profile" element={<RecruiterProfile/>}/>
             
          <Route path="*" element={<Navigate to="/recruiter/dashboard" replace />} />
        </Routes>
      </Box>
    </Box>
  );
}


function UserLayout() {
  return (
    <Box sx={{ display: "flex" }}>
      <UserNavbar />
      <UserSidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          width: "calc(100% - 240px)",
          overflowX: "hidden",
          background:
            "linear-gradient(180deg, #f8fafc 0%, #ffffff 42%, #eef2f7 100%)",
          minHeight: "100vh",
          mt: "72px",
          p: { xs: 2.5, md: 4, lg: 5 },
        }}RecruiterProfile
      >
        <Routes>
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="jobs" element={<UserJobs />} />
          <Route path="applications" element={<UserApplications />} />
          <Route path="profile" element={<UserProfile />} />
          <Route path="jobs/:jobId" element={<UserJobDetails />} />
          

          
        </Routes>
      </Box>
    </Box>
  );
}


function MainLayout() {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <PublicNavbar />

      <Box component="main" sx={{ flex: 1, width: "100%", overflowX: "hidden" }}>
        <Routes>
          <Route index element={<PublicHome />} />
          <Route path="home" element={<PublicHome />} />
          <Route path="jobs" element={<PublicJobs />} />
          <Route path="about" element={<PublicAbout />} />
          <Route path="contact" element={<PublicContact />} />
          <Route path="login" element={<PublicLogin />} />
          <Route path="user" element={<PublicUser/>}/>
          <Route path="recruiter-register" element={<PublicRegister/>}/>
          <Route path="*" element={<Navigate to="/main" replace />} />
        </Routes>
      </Box>

      <PublicFooter />
    </Box>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/main/login" replace />} />
        <Route path="/admin/*" element={<AdminLayout />} />
        <Route path="/recruiter/*" element={<RecruiterLayout />} />
        <Route path="/main/*" element={<MainLayout />} />
        <Route path="/user/*" element={<UserLayout/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
