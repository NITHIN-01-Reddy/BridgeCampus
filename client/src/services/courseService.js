import axios from "axios";

const API = "http://localhost:5000/api/lms/courses";

const token = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const getCourses = async () => {
  const res = await axios.get(API, token());
  return res.data;
};

export const getMyCourses = async () => {
  const res = await axios.get(
    `${API}/my-courses`,
    token()
  );
  return res.data;
};

export const createCourse = async (course) => {
  const res = await axios.post(
    API,
    course,
    token()
  );
  return res.data;
};

export const updateCourse = async (id, course) => {
  const res = await axios.put(
    `${API}/${id}`,
    course,
    token()
  );
  return res.data;
};

export const deleteCourse = async (id) => {
  const res = await axios.delete(
    `${API}/${id}`,
    token()
  );
  return res.data;
};

export const publishCourse = async (id) => {
  const res = await axios.patch(
    `${API}/${id}/publish`,
    {},
    token()
  );
  return res.data;
};