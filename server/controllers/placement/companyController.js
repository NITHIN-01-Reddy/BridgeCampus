import Company from "../../models/placement/Company.js";

/*
====================================================
Create Company
====================================================
*/

export const createCompany = async (req, res) => {
  try {

    if (!["mentor", "teacher", "admin"].includes(req.user.role)) {
      return res.status(403).json({
        message: "Only mentors, teachers and admins can create companies.",
      });
    }

    const {
      name,
      logo,
      industry,
      website,
      location,
      hrEmail,
      description,
    } = req.body;

    const company = await Company.create({
      name,
      logo,
      industry,
      website,
      location,
      hrEmail,
      description,

      createdBy: req.user._id,
      createdByName: req.user.name,
      createdByRole: req.user.role,
    });

    res.status(201).json({
      success: true,
      message: "Company created successfully.",
      company,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

/*
====================================================
Get All Companies
====================================================
*/

export const getCompanies = async (req, res) => {
  try {

    const companies = await Company.find()
      .sort({ createdAt: -1 });

    res.json(companies);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

/*
====================================================
Get Company
====================================================
*/

export const getCompanyById = async (req, res) => {
  try {

    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        message: "Company not found",
      });
    }

    res.json(company);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

/*
====================================================
Update Company
====================================================
*/

export const updateCompany = async (req, res) => {
  try {

    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        message: "Company not found",
      });
    }

    if (
      req.user.role !== "admin" &&
      company.createdBy.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    Object.assign(company, req.body);

    await company.save();

    res.json({
      success: true,
      message: "Company updated successfully.",
      company,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

/*
====================================================
Delete Company
====================================================
*/

export const deleteCompany = async (req, res) => {
  try {

    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        message: "Company not found",
      });
    }

    if (
      req.user.role !== "admin" &&
      company.createdBy.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    await company.deleteOne();

    res.json({
      success: true,
      message: "Company deleted successfully.",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};