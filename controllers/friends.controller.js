const { friends } = require('../models/friends.model');

function postFriend(req, res) {
  if (!req.body.name) {
    return res.status(400).json({ error: 'Name is required' });
  }
  const newFriend = {
    id: friends.length + 1,
    name: req.body.name
  }
  friends.push(newFriend);
  res.status(201).json(newFriend);
}

function getFriends(req, res) {
  res.json(friends);
}

function getFriend(req, res) {
  const friendId = Number(req.params.id)
  const friend = friends.find(f => f.id === friendId);
  if (friend) {
    res.json(friend);
  } else {
    res.status(404).json({ error: 'Friend not found' });
  }
}

module.exports = {
  postFriend,
  getFriends,
  getFriend
}