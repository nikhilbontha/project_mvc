const index = (req, res) => {
  res.render('index', { title: 'Home' });
};

const about = (req, res) => {
  res.send('About page');
};

const get = (req, res) => {
  res.send('GET /get route works!');
};

module.exports = {
  index,
  about,
  get
};