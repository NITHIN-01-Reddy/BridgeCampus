import User from "../models/User.js";
import Job from "../models/Job.js";
import Course from "../models/Course.js";
import { knnRankBySkills } from "../utils/knnSimilarity.js";


export const recommendMentors = async (req, res) => {
  try {
    const student = await User.findById(req.user.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    if (student.role !== "student") {
      return res.status(403).json({ message: "Only students allowed" });
    }

    

    const mentors = await User.find({ role: "mentor" });


    const ranked = knnRankBySkills(student.skills, mentors, {
      getSkills: (mentor) => mentor.skills,
      k: 5,
    });

   
    const response = ranked.map(({ item, score, sharedSkills }) => ({
      mentor: item,
      score,
      sharedSkills,
    }));

    res.json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


 
export const recommendAlumni = async (req, res) => {
  try {
    const student = await User.findById(req.user.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    if (student.role !== "student") {
      return res.status(403).json({ message: "Only students allowed" });
    }

    const alumni = await User.find({ role: "alumni" });

    const ranked = knnRankBySkills(student.skills, alumni, {
      getSkills: (alumnus) => alumnus.skills,
      k: 5,
    });

    const response = ranked.map(({ item, score, sharedSkills }) => ({
      alumni: item,
      score,
      sharedSkills,
    }));

    res.json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



export const recommendJobs = async (req, res) => {
  try {
    const student = await User.findById(req.user.id);

    const studentSkills = student.skills?.toLowerCase().split(",") || [];

    const jobs = await Job.find();

    const recommendations = jobs.map((job) => {
      const jobSkills = job.skills?.toLowerCase().split(",") || [];

      let score = 0;
      studentSkills.forEach((skill) => {
        if (jobSkills.includes(skill.trim())) {
          score++;
        }
      });

      return { job, score };
    });

    const sorted = recommendations.sort((a, b) => b.score - a.score);

    res.json(sorted.slice(0, 10));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const recommendCourses = async (req, res) => {
  try {
    const student = await User.findById(req.user.id);

    const interests = student.interests?.toLowerCase().split(",") || [];

    const courses = await Course.find();

    const recommendations = courses.map((course) => {
      const category = course.category.toLowerCase();

      let score = 0;
      interests.forEach((interest) => {
        if (category.includes(interest.trim())) {
          score++;
        }
      });

      return { course, score };
    });

    const sorted = recommendations.sort((a, b) => b.score - a.score);

    res.json(sorted.slice(0, 10));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

