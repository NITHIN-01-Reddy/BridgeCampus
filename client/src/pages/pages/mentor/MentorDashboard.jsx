import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaBook,
  FaPlusCircle,
  FaBuilding,
  FaVideo,
  FaComments,
  FaProjectDiagram,
  FaBriefcase,
  FaMapMarkerAlt,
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
  THEMES,
} from "../../components/dashboard/DashboardKit";

const MODULES = [
  { to: "/create-course", label: "Create a course", desc: "Add lessons, videos and PDFs, then publish for students.", icon: FaPlusCircle, featured: true },
  { to: "/mentor-courses", label: "My courses", desc: "Edit, publish or review what you've built.", icon: FaBook, tone: "green" },
  { to: "/mentor-webinars", label: "Webinars", desc: "Schedule a live session for students.", icon: FaVideo, tone: "rose" },
  { to: "/mentor-chat", label: "Chat", desc: "Reply to students and fellow mentors.", icon: FaComments, tone: "blue" },
  { to: "/companies/create", label: "Add a company", desc: "Share placement details for a company.", icon: FaBuilding, tone: "amber" },
  { to: "/companies", label: "Companies", desc: "Manage the companies you've added.", icon: FaBuilding, tone: "violet" },
  { to: "/mentor-feed", label: "Feed", desc: "Posts from across the campus network.", icon: FaProjectDiagram, tone: "blue" },
  { to: "/mentor-jobs", label: "Opportunities", desc: "Post or browse openings for students.", icon: FaBriefcase, tone: "green" },
];

function MentorDashboard() {
  const token = localStorage.getItem("token");

  const [profile, setProfile] = useState(null);
  const [courses, setCourses] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [webinars, setWebinars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const [courseRes, companyRes, webinarRes, profileRes] = await Promise.all([
          axios.get("http://localhost:5000/api/lms/courses/my-courses", { headers }),
          axios.get("http://localhost:5000/api/placement/companies", { headers }),
          axios.get("http://localhost:5000/api/webinars", { headers }),
          axios.get("http://localhost:5000/api/profile", { headers }),
        ]);
        setCourses(courseRes.data);
        setCompanies(companyRes.data);
        setWebinars(webinarRes.data);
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
  const firstName = (profile?.name || "Mentor").split(" ")[0];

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
          title: "Host a live session",
          text: "A short webinar is a quick way to answer students' questions.",
          to: "/mentor-webinars",
          cta: "Schedule a webinar",
        };

  return (
    <DashboardLayout theme={THEMES.mentor} homePath="/mentor-dashboard" profilePath="/mentor-profile" profile={profile}>
      <Hero
        name={firstName}
        lead="Your courses, companies and webinars in one place."
        title={courses.length === 0 && !loading ? "Create your first course" : "Keep your students learning"}
        primary={{ to: "/create-course", label: "Create a course" }}
        secondary={{ to: "/mentor-courses", label: "My courses" }}
        loading={loading}
        stats={[
          { label: "Total courses", value: courses.length },
          { label: "Published", value: published },
          { label: "Companies added", value: companies.length },
          { label: "Webinars", value: webinars.length },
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
                    tone="green"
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

        <Panel title="Recent companies" action={<PanelLink to="/companies">See all</PanelLink>}>
          {companies.length === 0 ? (
            <EmptyNote to="/companies/create" cta="Add a company">
              No companies added yet.
            </EmptyNote>
          ) : (
            <ul className="space-y-3">
              {companies.slice(0, 5).map((c) => (
                <li key={c._id}>
                  <Row
                    icon={FaBuilding}
                    tone="amber"
                    title={c.name}
                    sub={
                      c.location ? (
                        <span className="inline-flex items-center gap-1.5">
                          <FaMapMarkerAlt aria-hidden="true" /> {c.location}
                        </span>
                      ) : null
                    }
                    badge={
                      c.industry ? (
                        <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                          {c.industry}
                        </span>
                      ) : null
                    }
                    to={`/placement/company/${c._id}`}
                  />
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </DashboardLayout>
  );
}

export default MentorDashboard;
