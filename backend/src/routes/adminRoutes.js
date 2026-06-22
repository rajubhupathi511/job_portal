const express=require("express");

const router=express.Router();


const adminController=require("../controllers/adminController")

router.get('/users',adminController.getusers)
router.get('/get_recuriters',adminController.getrecruiters)
router.get('/getjobs',adminController.getJobs)
router.put('/update_recuriter',adminController.updaterecuriter)
router.get('/status_pending',adminController.getpendingapproval)
router.get('/all_applied_jobs',adminController.getappliedjobs)
router.get('/get_all_contact_us',adminController.getcontactus)
router.delete('/delete_job_by_id',adminController.deletejob)
router.put('/update_job',adminController.updatejob)
router.delete('/delete_user_by_id',adminController.deleteuser)
router.delete('/delete_recruiter_by_id',adminController.deleterecruiter)
router.delete('/delete_contact_by_id',adminController.deletecontact)
module.exports = router;