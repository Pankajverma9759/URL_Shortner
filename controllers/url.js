const shortid = require('shortid');
const URL = require('../models/url');

async function createShortUrl(req, res) {
    const body = req.body;

    if (!body.url) {
        return res.status(400).json({ error: 'URL is Required' });
    }

    const shortId = shortid.generate();

    await URL.create({
        shortId,
        redirectURL: body.url,
        visitHistory: []
    });

    return res.json({ id: shortId });
}

async function getAnalytics(req,res){
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortId});
    return res.json({
        totalClicks: result?.visitHistory?.length || 0,
        analytics: result.visitHistory || [],
    })
}

module.exports = {
    createShortUrl,
    getAnalytics,
};