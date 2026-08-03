import Lesson from "../../models/lms/Lesson.js";

/*
Create Lesson
*/

export const createLesson = async (req, res) => {

  try {

    const lesson = await Lesson.create(req.body);

    res.status(201).json(lesson);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/*
Get Lessons By Course
*/

export const getLessons = async (req, res) => {

  try {

    const lessons = await Lesson.find({
      course: req.params.courseId,
    }).sort({
      lessonNumber: 1,
    });

    res.json(lessons);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/*
Update Lesson
*/

export const updateLesson = async (req, res) => {

  try {

    const lesson =
      await Lesson.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(lesson);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/*
Delete Lesson
*/

export const deleteLesson = async (req, res) => {

  try {

    await Lesson.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Lesson deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};