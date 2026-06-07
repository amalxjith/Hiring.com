const Job = require("../models/job.model");


// CREATE JOB
exports.createJob = async (req, res) => {
  try {

    const job = await Job.create({
      ...req.body,
      postedBy: req.user._id,
    });

    res.status(201).json({
      message: "Job created successfully",
      job,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// GET ALL JOBS
exports.getJobs = async (req, res) => {
  try {

    const {
      keyword,
      location,
      employmentType,
    } = req.query;

    let query = {};

    // keyword search
    if (keyword) {
      query.title = {
        $regex: keyword,
        $options: "i",
      };
    }

    // location filter
    if (location) {
      query.location = {
        $regex: location,
        $options: "i",
      };
    }

    // employment type filter
    if (employmentType) {
      query.employmentType = employmentType;
    }

    const jobs = await Job.find(query)
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 });

    res.json({
      count: jobs.length,
      jobs,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// GET SINGLE JOB
exports.getSingleJob = async (req, res) => {
  try {

    const job = await Job.findById(req.params.id)
      .populate("postedBy", "name email");

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.json(job);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};