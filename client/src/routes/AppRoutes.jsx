import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AdminDashboard from "../pages/admin/AdminDashboard";
import StudentHome from "../pages/student/StudentHome";
import StudentDashboard from "../pages/student/StudentDashboard";
import FeedPage from "../pages/FeedPage";

import MentorDashboard from "../pages/mentor/MentorDashboard";
import TeacherDashboard from "../pages/teacher/TeacherDashboard";
import AlumniDashboard from "../pages/alumni/AlumniDashboard";
import WebinarPage from "../pages/webinar/WebinarPage";
import ChatPage from "../pages/chat/ChatPage";
import JobPortal from "../pages/jobs/JobPortal";
import ProfilePage from "../pages/profile/ProfilePage";
import MentorRecommendations
from "../pages/recommendations/MentorRecommendations";
import AlumniRecommendations
from "../pages/recommendations/AlumniRecommendations";
import JobRecommendations
from "../pages/recommendations/JobRecommendations";
import CourseRecommendations
from "../pages/recommendations/CourseRecommendations";

import StudentsPage from "../pages/students/StudentsPage";

import CreateCourse from "../pages/lms/CreateCourse";
import MentorCourses from "../pages/lms/MentorCourses";
import BrowseCourses from "../pages/lms/BrowseCourses";
import CourseDetails from "../pages/lms/CourseDetails";

import CreateCompany from "../pages/company/CreateCompany";
import CompanyDetails from "../pages/company/CompanyDetails";
import CompanyList from "../pages/company/companies";


import BridgeAI from "../features/bridgeAI/pages/BridgeAI";

import KNNCareerRecommender from '../components/KNNCareerRecommender';
import AlumniMentorship from "../components/AlumniMentorshipHub";
function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />
        <Route
        path="/student-home"
        element={<StudentHome />}
        />
        <Route
        path="/student-dashboard"
        element={<StudentDashboard />}
        />
        <Route
  path="/student-feed"
  element={<FeedPage />}
/>

         <Route
        path="/chat"
        element={<ChatPage />}
        />
        <Route
        path="/mentor-dashboard"
        element={<MentorDashboard />}
        />
         <Route
  path="/mentor-feed"
  element={<FeedPage />}
/>

<Route
  path="/teacher-dashboard"
  element={<TeacherDashboard />}
/>
 <Route
  path="/teacher-feed"
  element={<FeedPage />}
/>
<Route
  path="/alumni-dashboard"
  element={<AlumniDashboard />}
/>
<Route path="/alumni-feed" element={<FeedPage />} />
<Route path="/alumni-students" element={<StudentsPage />} />
<Route path="/teacher-students" element={<StudentsPage />} />
<Route
  path="/student-webinars"
  element={<WebinarPage />}
/>

<Route
  path="/mentor-webinars"
  element={<WebinarPage />}
/>

<Route
  path="/teacher-webinars"
  element={<WebinarPage />}
/>

<Route
  path="/alumni-webinars"
  element={<WebinarPage />}
/>
<Route
  path="/student-chat"
  element={<ChatPage />}
/>

<Route
  path="/mentor-chat"
  element={<ChatPage />}
/>

<Route
  path="/teacher-chat"
  element={<ChatPage />}
/>

<Route
  path="/alumni-chat"
  element={<ChatPage />}
/>

<Route
path="/student-jobs"
element={<JobPortal />}
/>

<Route
path="/mentor-jobs"
element={<JobPortal />}
/>

<Route
path="/teacher-jobs"
element={<JobPortal />}
/>

<Route
path="/alumni-jobs"
element={<JobPortal />}
/>
<Route
  path="/student-profile"
  element={<ProfilePage />}
/>

<Route
  path="/mentor-profile"
  element={<ProfilePage />}
/>

<Route
  path="/teacher-profile"
  element={<ProfilePage />}
/>

<Route
  path="/alumni-profile"
  element={<ProfilePage />}
/>

<Route
  path="/admin-profile"
  element={<ProfilePage />}
/>
<Route
path="/mentor-recommendations"
element={
<MentorRecommendations/>
}
/>
<Route
  path="/alumni-recommendations"
  element={
    <AlumniRecommendations />
  }
/>
<Route
path="/job-recommendations"
element={
<JobRecommendations/>
}
/>
<Route
path="/course-recommendations"
element={
<CourseRecommendations/>
}
/>
<Route
  path="/create-course"
  element={<CreateCourse />}
/>

<Route
  path="/mentor-courses"
  element={<MentorCourses />}
/>

<Route
  path="/courses"
  element={<BrowseCourses />}
/>

<Route
  path="/course/:id"
  element={<CourseDetails />}
/>
<Route
  path="/companies"
  element={<CompanyList />}
/>

<Route
  path="/companies/create"
  element={<CreateCompany />}
/>

<Route
  path="/placement/company/:id"
  element={<CompanyDetails />}
/>
<Route
    path="/student/bridge-ai"
    element={<BridgeAI />}
/>

<Route path="/knn-predictor" element={<KNNCareerRecommender />} />
<Route path="/alumni-mentorship" element={<AlumniMentorship />} />


      </Routes>
     
    </BrowserRouter>
  );
}

export default AppRoutes;