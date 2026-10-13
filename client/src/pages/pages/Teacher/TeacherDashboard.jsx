import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaBook,
  FaPlusCircle,
  FaVideo,
  FaProjectDiagram,
  FaBriefcase,
  FaBuilding,
  FaComments,
  FaCalendarAlt,
} from "react-icons/fa";

import {
  DashboardLayout,
  Hero,
  TileGrid,
  Panel,
  PanelLink,
  EmptyNote,
  Row,
  StatusPill,
  formatDate,
  THEMES,
} from "../../components/dashboard/DashboardKit";

/*
  Note: the old sidebar linked to /teacher-courses and /teacher-reports, which have
  no routes. Course management reuses the existing /mentor-courses and /create-course
  pages (the backend only requires a login for those endpoints).
*/
const MODULES = [
  { to: "/create-course", label: "Create a course", desc: "Build a new course and publish it for students.", icon: FaPlusCircle, featured: true },
  { to: "/mentor-courses", label: "Manage courses", desc: "Edit, publish or review your courses.", icon: FaBook, tone: "violet" },
  { to: "/teacher-webinars", label: "Webinars", desc: "Schedule and join live sessions.", icon: FaVideo, tone: "rose" },
  { to: "/teacher-chat", label: "Chat", desc: "Message students and colleagues.", icon: FaComments, tone: "blue" },
  { to: "/teacher-feed", label: "Feed", desc: "Posts from across the campus network.", icon: FaProjectDiagram, tone: "green" },
  { to: "/teacher-jobs", label: "Opportunities", desc: "Post or browse openings for students.", icon: FaBriefcase, tone: "amber" },
  { to: "/companies/create", label: "Add a company", desc: "Share placement details for a company.", icon: FaBuilding, tone: "violet" },
  { to: "/companies", label: "Companies", desc: "See every company on the platform.", icon: FaBuilding, tone: "blue" },
];

function TeacherDashboard() {
  const token = localStorage.getItem("token");

  const [profile, setProfile] = useState(null);
  const [courses, setCourses] = useState([]);
  const [webinars, setWebinars] = useState([]);
  const [students, setStudents] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const [courseRes, webinarRes, userRes, profileRes] = await Promise.all([
          axios.get("http://localhost:5000/api/lms/courses/my-courses", { headers }),
          axios.get("http://localhost:5000/api/webinars", { headers }),
          axios.get("http://localhost:5000/api/users", { headers }),
          axios.get("http://localhost:5000/api/profile", { headers }),
        ]);
        setCourses(courseRes.data);
        setWebinars(webinarRes.data);
        setStudents(userRes.data.filter((u) => u.role === "student").length);
        setProfile(profileRes.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [token]);

  const published = courses.filter((c) => c.isPublished).length;
  const drafts = courses.length - published;
  const firstName = (profile?.name || "Teacher").split(" ")[0];

  const next =
    drafts > 0
      ? {
          icon: FaBook,
          title: "Publish your drafts",
          text: `${drafts} of your courses ${drafts === 1 ? "is" : "are"} still hidden from students.`,
          to: "/mentor-courses",
          cta: "Review drafts",
        }
      : {
          icon: FaVideo,
          title: "Run a live class",
          text: "Schedule a webinar to walk students through a tricky topic.",
          to: "/teacher-webinars",
          cta: "Schedule a webinar",
        };

  return (
    <DashboardLayout theme={THEMES.teacher} homePath="/teacher-dashboard" profilePath="/teacher-profile" profile={profile}>
      <Hero
        name={firstName}
        lead="Your courses, webinars and students at a glance."
        title={courses.length === 0 && !loading ? "Create your first course" : "Keep your classes moving"}
        primary={{ to: "/create-course", label: "Create a course" }}
        secondary={{ to: "/mentor-courses", label: "Manage courses" }}
        loading={loading}
        stats={[
          { label: "Total courses", value: courses.length },
          { label: "Published", value: published },
          { label: "Webinars", value: webinars.length },
          { label: "Students on campus", value: students },
        ]}
        next={next}
      />

      <TileGrid heading="Everything you manage" modules={MODULES} />

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Panel title="Recent courses" action={<PanelLink to="/mentor-courses">See all</PanelLink>}>
          {courses.length === 0 ? (
            <EmptyNote to="/create-course" cta="Create a course">
              You haven't created any courses yet.
            </EmptyNote>
          ) : (
            <ul className="space-y-3">
              {courses.slice(0, 5).map((c) => (
                <li key={c._id}>
                  <Row
                    icon={FaBook}
                    tone="violet"
                    title={c.title}
                    sub={c.category || "General"}
                    badge={<StatusPill published={c.isPublished} />}
                    to="/mentor-courses"
                  />
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Upcoming webinars" action={<PanelLink to="/teacher-webinars">See all</PanelLink>}>
          {webinars.length === 0 ? (
            <EmptyNote to="/teacher-webinars" cta="Schedule a webinar">
              No webinars are scheduled right now.
            </EmptyNote>
          ) : (
            <ul className="space-y-3">
              {webinars.slice(0, 5).map((w) => (
                <li key={w._id}>
                  <Row icon={FaCalendarAlt} tone="rose" title={w.title} sub={formatDate(w.date)} to="/teacher-webinars" />
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </DashboardLayout>
  );
}

export default TeacherDashboard;
