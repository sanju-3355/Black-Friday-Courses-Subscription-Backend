const router = require("express").Router();
const Subscription = require("../models/Subscription");
const Course = require("../models/Course");
const auth = require("../middleware/auth");

router.post("/subscribe", auth, async (req, res) => {
  const { courseId, promo } = req.body;
  const course = await Course.findById(courseId);

  let pricePaid = course.price;

  if (course.price > 0) {
    if (promo !== "BFSALE25") {
      return res.status(400).json({ msg: "Invalid Promo Code" });
    }
    pricePaid = course.price / 2;
  }

  const sub = await Subscription.create({
    userId: req.user.id,
    courseId,
    pricePaid
  });

  res.json(sub);
});

router.get("/my-courses", auth, async (req, res) => {
  const subs = await Subscription.find({ userId: req.user.id });
  res.json(subs);
});

module.exports = router;
