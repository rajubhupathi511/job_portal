const express=require("express");

const router=express.Router();


const publicController=require("../controllers/publicControllers")

router.post('/create_user',publicController.createuser)
router.post('/create_recruiter', publicController.createrecruiter)
router.post('/create_conatct_us',publicController.createcontactus)
router.post('/login_check_recruiter',publicController.recruiterlogin)
router.post('/login_check_user',publicController.userlogin)


router.post('/encpayload',publicController.generateEncPayoad)

module.exports = router;