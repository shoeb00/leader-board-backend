const { sequelize } = require('../../../db.js');

const watchedVideo = async (req, res) => {
  try {
    const { points = 20, email, videoId } = req.query;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid user email');
    }
    const user = await sequelize.user.findOne({ where: { email }, raw: true });
    if (!user) throw new Error('User email not found');
    await sequelize['user'].update({ points: user.points + points }, { where: { email } });
    await sequelize['history'].create({ videoId, email });
    res
      .status(200)
      .json({
        message: `You are awarded ${points} points! and you total points are ${
          user.points + points
        }`,
      });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};

module.exports = { watchedVideo };
