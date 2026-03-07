const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync");
const Review = require("../models/review");
const Listing = require("../models/listing");
const {validateReview,isloggedIn,isReviewAuthor} = require("../middleware");

const reviewControllers = require("../controllers/reviews");

//review routes
//post route
router.post("/",isloggedIn,validateReview,wrapAsync(reviewControllers.createReview));

//Dlete Route 
router.delete("/:reviewId",isloggedIn,isReviewAuthor,wrapAsync(reviewControllers.destroyReview));

module.exports = router;