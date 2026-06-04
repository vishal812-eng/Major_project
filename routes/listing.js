const espress = require('express');
const router = espress.Router();
const wrapAsync = require('../utils/wrapAsync');
const Listing = require('../models/listing');
const {isloggedIn} = require('../middleware');
const {isOwner} = require('../middleware');
const {validateListing} = require('../middleware');
const listingController = require('../controllers/listing');
const multer  = require('multer');
const {storage} = require('../cloudconfig');
const upload = multer({ storage: storage });


router
    .route("/")
    .get(wrapAsync(listingController.index))

    .post(isloggedIn,
        upload.single('listing[image]'),
        validateListing,
        wrapAsync(listingController.createListing));
    

//new router
router.get("/new",isloggedIn,listingController.renderNewForm);


router
    .route("/:id")
    .get(wrapAsync(listingController.showListing))

    .put(isloggedIn,isOwner,upload.single('listing[image]'),validateListing,wrapAsync(listingController.updateListing))

    .delete(isloggedIn,isOwner,wrapAsync(listingController.destroyListing));

 

//edit route
router.get("/:id/edit",isloggedIn,isOwner,wrapAsync(listingController.renderEditForm));

module.exports = router;