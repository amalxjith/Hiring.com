const express = require("express");

const router = express.Router();

const {
  createJob,
  getJobs,
  getSingleJob,
} = require("../controllers/job.controller");

const {
  protect,
  authorize,
} = require("../middleware/auth.middleware");
const { getEmployerJobs } = require("../controllers/application.controller");


// CREATE JOB
router.post(
  "/",
  protect,
  authorize("employer"),
  createJob
);


// GET ALL JOBS
router.get("/", getJobs);


// GET SINGLE JOB
router.get("/:id", getSingleJob);

router.get(
  "/employer/my-jobs",
  protect,
  authorize("employer"),
  getEmployerJobs
);


module.exports = router;