import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaBriefcase,
  FaComments,
  FaVideo,
  FaBuilding,
  FaUserFriends,
  FaCalendarAlt,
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
  formatDate,
  THEMES,
} from "../../components/dashboard/DashboardKit";

/*
  Note: the old sidebar linked to /alumni-network, which has no route. The mentorship
  hub (/alumni-mentorship) is used in its place.
*/
const MODULES = [
  { to: "/alumni-jobs", label: "Post a job", desc: "Share an opening or referral with students.", icon: FaBriefcase, featured: true },
  { to: "/alumni-chat", label: "Chat", desc: "Reply to students who reached out.", icon: FaComments, tone: "blue" },
  { to: "/alumni-webinars", label: "Career sessions", desc: "Join or host a session on your field.", icon: FaVideo, tone: "rose" },
  { to: "/alumni-mentorship", label: "Mentorship hub", desc: "Browse alumni mentorship and referrals.", icon: FaUserFriends, tone: "violet" },
  { to: "/companies", label: "Companies", desc: "See placement details by company.", icon: FaBuilding, tone: "amber" },
];

function AlumniDashboard() {
  const token = localStorage.getItem("token");

  const [profile, setProfile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [webinars, setWebinars] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const [jobRes, webinarRes, companyRes, profileRes] = await Promise.all([
          axios.get("http://localhost:5000/api/jobs", { headers }),
          axios.get("http://localhost:5000/api/webinars", { headers }),
          axios.get("http://localhost:5000/api/placement/companies", { headers }),
          axios.get("http://localhost:5000/api/profile", { headers }),
        ]);
        setJobs(jobRes.data);
        setWebinars(webinarRes.data);
        setCompanies(companyRes.data);
        setProfile(profileRes.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [token]);

  const firstName = (profile?.name || "there").split(" ")[0];

  // postedBy may be an id string or a populated user object
  const myId = profile?._id;
  const myJobs = jobs.filter((j) => {
    const owner = typeof j.postedBy === "object" ? j.postedBy?._id : j.postedBy;
    return myId && owner === myId;
  });

  return (
    <DashboardLayout theme={THEMES.alumni} homePath="/alumni-dashboard" profilePath="/alumni-profile" profile={profile}>
      <Hero
        name={firstName}
        lead="Help the next batch get hired, one referral or conversation at a time."
        title={myJobs.length === 0 && !loading ? "Post your first opening for students" : "Keep the referrals coming"}
        primary={{ to: "/alumni-jobs", label: "Post a job" }}
        secondary={{ to: "/alumni-webinars", label: "Career sessions" }}
        loading={loading}
        stats={[
          { label: "Jobs you've posted", value: myJobs.length },
          { label: "Jobs on the portal", value: jobs.length },
          { label: "Sessions scheduled", value: webinars.length },
          { label: "Companies listed", value: companies.length },
        ]}
        next={{
          icon: FaVideo,
          title: "Join a career session",
          text: "Students ask the best questions live. Share what your first year was like.",
          to: "/alumni-webinars",
          cta: "See sessions",
        }}
      />

      <TileGrid heading="Ways to help students" modules={MODULES} />

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Panel title="Latest openings" action={<PanelLink to="/alumni-jobs">See all</PanelLink>}>
          {jobs.length === 0 ? (
            <EmptyNote to="/alumni-jobs" cta="Post a job">
              No openings have been posted yet.
            </EmptyNote>
          ) : (
            <ul className="space-y-3">
              {jobs.slice(0, 5).map((j) => (
                <li key={j._id}>
                  <Row
                    icon={FaBriefcase}
                    tone="amber"
                    title={j.title}
                    sub={
                      <span className="inline-flex items-center gap-1.5">
                        {j.company}
                        {j.location && (
                          <>
                            <FaMapMarkerAlt aria-hidden="true" className="ml-2" /> {j.location}
                          </>
                        )}
                      </span>
                    }
                    to="/alumni-jobs"
                  />
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Upcoming career sessions" action={<PanelLink to="/alumni-webinars">See all</PanelLink>}>
          {webinars.length === 0 ? (
            <EmptyNote to="/alumni-webinars" cta="Open sessions">
              No sessions are scheduled right now.
            </EmptyNote>
          ) : (
            <ul className="space-y-3">
              {webinars.slice(0, 5).map((w) => (
                <li key={w._id}>
                  <Row icon={FaCalendarAlt} tone="rose" title={w.title} sub={formatDate(w.date)} to="/alumni-webinars" />
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </DashboardLayout>
  );
}

export default AlumniDashboard;
