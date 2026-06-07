const express = require("express");

const router = express.Router();

const {
  applyJob,
  getMyApplications,
  getJobApplicants,
  updateApplicationStatus,
} = require(
  "../controllers/application.controller"
);

const {
  protect,
  authorize,
} = require("../middleware/auth.middleware");


// APPLY JOB
router.post(
  "/apply/:id",
  protect,
  authorize("candidate"),
  applyJob
);


// MY APPLICATIONS
router.get(
  "/my",
  protect,
  authorize("candidate"),
  getMyApplications
);


// EMPLOYER VIEW APPLICANTS
router.get(
  "/job/:jobId",
  protect,
  authorize("employer"),
  getJobApplicants
);


// UPDATE STATUS
router.put(
  "/:id/status",
  protect,
  authorize("employer"),
  updateApplicationStatus
);


module.exports = router;