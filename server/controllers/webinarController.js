import Webinar from "../models/Webinar.js";

// CREATE WEBINAR
export const createWebinar = async (req, res) => {
  try {

    // Role Check
    if (
      req.user.role !== "mentor" &&
      req.user.role !== "teacher" &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message:
          "Only mentors, teachers and admins can create webinars",
      });
    }

    const {
      title,
      description,
      date,
      time,
      meetingLink,
    } = req.body;

    const webinar = await Webinar.create({
      title,
      description,
      date,
      time,
      meetingLink,
      createdBy: req.user.name,
      creatorRole: req.user.role,
    });

    res.status(201).json(webinar);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// GET ALL WEBINARS
export const getWebinars = async (req, res) => {
  try {

    const webinars = await Webinar.find().sort({
      createdAt: -1,
    });

    res.status(200).json(webinars);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};
// import Webinar from "../models/Webinar.js";

// export const createWebinar = async (req, res) => {
//   try {

//     const webinar = await Webinar.create(req.body);

//     res.status(201).json(webinar);

//   } catch (error) {

//     res.status(500).json({
//       message: error.message,
//     });

//   }
// };

// export const getWebinars = async (req, res) => {
//   try {

//     const webinars = await Webinar.find().sort({
//       createdAt: -1,
//     });

//     res.status(200).json(webinars);

//   } catch (error) {

//     res.status(500).json({
//       message: error.message,
//     });

//   }
// };