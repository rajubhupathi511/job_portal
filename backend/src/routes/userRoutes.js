const express = require("express");

const router = express.Router();

const userController = require("../controllers/userControllers")


router.post('/apply_job',userController.applyjob )
router.put('/profile_update',userController.updateprofile)
router.get('/get_all_jobs',userController.getalljobs)
router.get('/search_jobs',userController.searchjobs)
router.get('/get_job_by_id',userController.searchjobsbyid)
router.get('/view_by_id',userController.viewprofilebyid)
router.get('/get_applied_jobs',userController.viewappliedjobsbyid)




module.exports = router;