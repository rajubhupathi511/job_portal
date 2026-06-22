const express = require("express");

const router = express.Router();

const recruiterController = require("../controllers/recruiterControllers")


router.post('/create_job', recruiterController.createJob)
router.put('/update_job',recruiterController.updatejob)
router.delete('/delete_job',recruiterController.deletejob)
router.put('/update_recruiter',recruiterController.updaterecruiter)
router.get('/recruiter_jobs',recruiterController.getrecruiterjobs)
router.get('/recruiter_profile',recruiterController.getrecruiterprofile)
router.get('/recruiter_applications',recruiterController.getrecruiterapplications)
router.get('/recruiters_applied_candidates',recruiterController.getAppliedCandidatesByRecruiter)
router.put('/application_status_update',recruiterController.updatejobstatus)




module.exports = router;