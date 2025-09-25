const app = require('./server');
const { watchedVideo } = require('./src/models/controllers/videos.js');

app.get('/v1/watchedVideo', watchedVideo);
