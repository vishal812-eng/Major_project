const espress = require('express');
const router = espress.Router();
const wrapAsync = require('../utils/wrapAsync');
const Listing = require('../models/listing');
const {isloggedIn} = require('../middleware');
const {isOwner} = require('../middleware');
const {validateListing} = require('../middleware');

const listingController = require('../controllers/listing');

router
    .route("/")
    .get(wrapAsync(listingController.index))

    .post(validateListing,wrapAsync(listingController.createListing));


router
    .route("/:id")
    .get(wrapAsync(listingController.showListing))

    .put(isloggedIn,isOwner,validateListing,wrapAsync(listingController.updateListing))

    .delete(isloggedIn,isOwner,wrapAsync(listingController.destroyListing));

//new route
router.get("/new",isloggedIn,listingController.renderNewForm); 

//edit route
router.get("/:id/edit",isloggedIn,isOwner,wrapAsync(listingController.renderEditForm));

module.exports = router;