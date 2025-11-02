import { Router } from 'express';
import { AsyncHandler } from '../utils/AsyncHandler.js';
import { verifyJWT } from '../middleware/auth.middleware.js';
import { ContentModel } from '../models/content.model.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { linkModel } from '../models/share.models.js';

const router = Router();

router.post(
	'/',
	verifyJWT,
	AsyncHandler(async (req, res, next) => {
		const link = req.body.link;
		const title = req.body.title;
		const content = req.body.content;
		const tags = req.body.tags;
		const userId = req.user._id;
		const category = req.body.category
		await ContentModel.create({
			link,
			title,
			content,
			tags,
			userId,
			category
		});

		return res.json({
			message: 'content added',
		});
	})
);
router.get(
	'/',
	verifyJWT,
	AsyncHandler(async (req, res, next) => {
		const userId = req.user._id;
		const contents = await ContentModel.find({ userId: userId }).populate('userId', 'username');

		res.json(
			new ApiResponse(
				200,
				{
					contents,
				},
				'contents fetched successfully'
			)
		);
	})
);

router.delete(
	'/:contentId',
	verifyJWT,
	AsyncHandler(async (req, res, next) => {
		const userId = req.user._id;
		const contentId = req.params.contentId;
		const contents = await ContentModel.deleteOne({
			_id: contentId,
			userId,
		});

		res.json({
			message: 'Content deleted succesfully',
		});
	})
);



export default router;
