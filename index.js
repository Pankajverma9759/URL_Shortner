const express = require('express');
const app = express();
const urlRoutes = require('./routes/url');
const URL = require('./models/url');
const { connectdb} = require('./db');
const PORT = 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

connectdb('mongodb://127.0.0.1:27017/URI').then( () =>{
    console.log('database Connected');
})

app.use('/url', urlRoutes);

app.get('/:shortId', async (req,res) =>{
      const shortId = req.params.shortId;
     const entry = await URL.findOneAndUpdate({
         shortId
      }, {$push: {
         visitHistory: { timestamp: Date.now()}
      }});
      res.redirect(entry.redirectURL);
})

app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`);
})