const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isloggedIn, isOwner, validateListing } = require("../middleware.js");

const ListingController = require("../controllers/listings.js");
const { storage } = require("../cloudconfig.js");
const multer = require("multer");
const upload = multer({ storage });

router
  .route("/")
  .get(wrapAsync(ListingController.index))
  .post(
    isloggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(ListingController.createListing)
  );

//search route

router.get("/search", async (req, res) => {
  try {
    const title = req.query.title;
    const allListings = await Listing.find({
      title: { $regex: title, $options: "i" },
    });
    res.render("listings/index", { allListings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
});

//new Route
router.get("/new", isloggedIn, ListingController.renderNewForm);

router
  .route("/:id")
  .get(wrapAsync(ListingController.showListing))
  .put(
    isloggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(ListingController.updateListing)
  )
  .delete(isloggedIn, isOwner, wrapAsync(ListingController.destroyListing));

//edit route
router.get(
  "/:id/edit",
  isloggedIn,
  isOwner,
  wrapAsync(ListingController.renderEditForm)
);

//search route

module.exports = router;
