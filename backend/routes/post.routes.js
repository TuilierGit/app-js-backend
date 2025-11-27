const express = require("express");
const {
  getPosts,
  setPosts,
  editPost,
  deletePost,
  likePost,
  dislikePost,
} = require("../controllers/post.controllers");
const router = express.Router();

////////////////////
/// Methode 1

// router.patch("/dislike-post/:id", (req, res) => {
//   res.json({ message: "Post disliké : id : " + req.params.id });
// });

////////////////////
/// Methode 2

router.get("/", getPosts);
router.post("/", setPosts);
router.put("/:id", editPost);
router.delete("/:id", deletePost);
router.patch("/like-post/:id", likePost);
router.patch("/dislike-post/:id", dislikePost);

////////////////////

module.exports = router;
