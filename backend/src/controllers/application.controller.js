const Application = require("../models/application.model");

const Job = require("../models/job.model");

// APPLY FOR JOB
exports.applyJob = async (req, res) => {
  try {
    const { id } = req.params;

    // check job exists
    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    // prevent duplicate application
    const alreadyApplied = await Application.findOne({
      job: id,
      applicant: req.user._id,
    });

    if (alreadyApplied) {
      return res.status(400).json({
        message: "Already applied",
      });
    }

    // create application
    const application = await Application.create({
      job: id,
      applicant: req.user._id,
      resume: req.body.resume,
      coverLetter: req.body.coverLetter,
    });

    res.status(201).json({
      message: "Application submitted",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// CANDIDATE APPLICATIONS
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      applicant: req.user._id,
    })
      .populate("job")
      .sort({ createdAt: -1 });

    res.json({
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// EMPLOYER VIEW APPLICANTS
exports.getJobApplicants = async (req, res) => {
  try {
    const applications = await Application.find({
      job: req.params.jobId,
    })
      .populate("applicant", "name email skills")
      .populate("job");

    res.json({
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE APPLICATION STATUS
exports.updateApplicationStatus = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    application.status = req.body.status;

    await application.save();

    res.json({
      message: "Application status updated",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getEmployerJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      postedBy: req.user._id,
    }).sort({
      createdAt: -1,
    });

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
