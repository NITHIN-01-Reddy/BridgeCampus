import Course from "../../models/lms/Course.js";

/*
====================================================
Create Course
Only Teacher / Mentor / Admin
====================================================
*/
export const createCourse = async (req, res) => {
  try {

    console.log("========== USER ==========");
    console.log(req.user);

    console.log("========== BODY ==========");
    console.log(req.body);

    if (!["teacher", "mentor", "admin"].includes(req.user.role)) {
      return res.status(403).json({
        message: "Only teachers and mentors can create courses.",
      });
    }

    const {
      title,
      description,
      category,
      thumbnail,
      videos,
      pdfs,
      resources,
    } = req.body;

    const course = await Course.create({
      title,
      description,
      category,
      thumbnail,

      teacher: req.user._id,      // Prefer _id
      teacherName: req.user.name,
      teacherRole: req.user.role,

      videos: videos || [],
      pdfs: pdfs || [],
      resources: resources || [],
    });

    return res.status(201).json({
      success: true,
      message: "Course created successfully.",
      course,
    });

  } catch (error) {

    console.error("========== ERROR ==========");
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
      stack: error.stack,
    });

  }
};
// export const createCourse = async (req, res) => {
//   try {

//     if (
//       !["teacher", "mentor", "admin"].includes(req.user.role)
//     ) {
//       return res.status(403).json({
//         message: "Only teachers and mentors can create courses.",
//       });
//     }

//     const {
//       title,
//       description,
//       category,
//       thumbnail,
//       videos,
//       pdfs,
//       resources,
//     } = req.body;

//     const course = await Course.create({
//       title,
//       description,
//       category,
//       thumbnail,

//       teacher: req.user.id,
//       teacherName: req.user.name,
//       teacherRole: req.user.role,

//       videos: videos || [],
//       pdfs: pdfs || [],
//       resources: resources || [],
//     });

//     res.status(201).json({
//       success: true,
//       message: "Course created successfully.",
//       course,
//     });

//   } catch (error) {

//     console.log(error);

//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });

//   }
// };

/*
====================================================
Get Published Courses
Visible to Students
====================================================
*/

export const getPublishedCourses = async (req, res) => {

  try {

    const courses = await Course.find({
      isPublished: true,
    }).sort({
      createdAt: -1,
    });

    res.json(courses);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/*
====================================================
Get Mentor Courses
====================================================
*/

export const getMyCourses = async (req, res) => {

  try {

    const courses = await Course.find({
      teacher: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.json(courses);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/*
====================================================
Get Single Course
====================================================
*/

export const getCourseById = async (req, res) => {

  try {

    const course =
      await Course.findById(req.params.id);

    if (!course) {

      return res.status(404).json({
        message: "Course not found",
      });

    }

    res.json(course);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/*
====================================================
Update Course
====================================================
*/

export const updateCourse = async (req, res) => {

  try {

    const course =
      await Course.findById(req.params.id);

    if (!course) {

      return res.status(404).json({
        message: "Course not found",
      });

    }

    if (
      req.user.role !== "admin" &&
      course.teacher.toString() !== req.user.id
    ) {

      return res.status(403).json({
        message: "Unauthorized",
      });

    }

    Object.assign(course, req.body);

    await course.save();

    res.json({
      success: true,
      message: "Course updated.",
      course,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/*
====================================================
Delete Course
====================================================
*/

export const deleteCourse = async (req, res) => {

  try {

    const course =
      await Course.findById(req.params.id);

    if (!course) {

      return res.status(404).json({
        message: "Course not found",
      });

    }

    if (
      req.user.role !== "admin" &&
      course.teacher.toString() !== req.user.id
    ) {

      return res.status(403).json({
        message: "Unauthorized",
      });

    }

    await course.deleteOne();

    res.json({
      success: true,
      message: "Course deleted successfully.",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/*
====================================================
Publish / Unpublish Course
====================================================
*/

export const publishCourse = async (req, res) => {

  try {

    const course =
      await Course.findById(req.params.id);

    if (!course) {

      return res.status(404).json({
        message: "Course not found",
      });

    }

    if (
      req.user.role !== "admin" &&
      course.teacher.toString() !== req.user.id
    ) {

      return res.status(403).json({
        message: "Unauthorized",
      });

    }

    course.isPublished = !course.isPublished;

    if (course.isPublished) {

      course.publishedAt = new Date();

    } else {

      course.publishedAt = null;

    }

    await course.save();

    res.json({
      success: true,
      message: course.isPublished
        ? "Course published."
        : "Course unpublished.",
      course,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};