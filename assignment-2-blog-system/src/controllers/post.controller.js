const mongoose = require('mongoose');
const Post = require('../models/post.model');
const User = require('../models/user.model');
const ApiError = require('../utils/api-error');
const { getPagination, getSort } = require('../utils/query-options');

const getPosts = async (req, res, next) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const sort = getSort(req.query, '-createdAt');
    const [posts, total] = await Promise.all([
      Post.find().populate('author', 'name email bio createdAt').sort(sort).skip(skip).limit(limit),
      Post.countDocuments()
    ]);

    res.status(200).json({
      success: true,
      data: posts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

const getPostById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid post id');
    }

    const post = await Post.findById(req.params.id).populate('author', 'name email bio createdAt');

    if (!post) {
      throw new ApiError(404, 'Post not found');
    }

    res.status(200).json({
      success: true,
      data: post
    });
  } catch (error) {
    next(error);
  }
};

const createPost = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.body.author)) {
      throw new ApiError(400, 'Invalid author id');
    }

    const author = await User.findById(req.body.author);

    if (!author) {
      throw new ApiError(404, 'Author not found');
    }

    const post = await Post.create(req.body);
    const populatedPost = await post.populate('author', 'name email bio createdAt');

    res.status(201).json({
      success: true,
      data: populatedPost
    });
  } catch (error) {
    next(error);
  }
};

const updatePost = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid post id');
    }

    if (req.body.author && !mongoose.Types.ObjectId.isValid(req.body.author)) {
      throw new ApiError(400, 'Invalid author id');
    }

    if (req.body.author) {
      const author = await User.findById(req.body.author);

      if (!author) {
        throw new ApiError(404, 'Author not found');
      }
    }

    const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('author', 'name email bio createdAt');

    if (!post) {
      throw new ApiError(404, 'Post not found');
    }

    res.status(200).json({
      success: true,
      data: post
    });
  } catch (error) {
    next(error);
  }
};

const deletePost = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid post id');
    }

    const post = await Post.findByIdAndDelete(req.params.id);

    if (!post) {
      throw new ApiError(404, 'Post not found');
    }

    res.status(200).json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

const likePost = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid post id');
    }

    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true, runValidators: true }
    ).populate('author', 'name email bio createdAt');

    if (!post) {
      throw new ApiError(404, 'Post not found');
    }

    res.status(200).json({
      success: true,
      data: post
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  likePost
};
