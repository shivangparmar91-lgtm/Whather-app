const db = require('../db');

// Get Favorites
exports.getFavorites = async (req, res) => {
  const userId = req.user.id;

  try {
    const [favorites] = await db.query(
      'SELECT * FROM favorites WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    res.json(favorites);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching favorites' });
  }
};

// Add Favorite
exports.addFavorite = async (req, res) => {
  const userId = req.user.id;
  const { city_name } = req.body;

  if (!city_name) {
    return res.status(400).json({ message: 'City name is required' });
  }

  try {
    // Check if already exists for this user
    const [existing] = await db.query(
      'SELECT * FROM favorites WHERE user_id = ? AND city_name = ?',
      [userId, city_name]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: 'City already in favorites' });
    }

    // Insert
    const [result] = await db.query(
      'INSERT INTO favorites (user_id, city_name) VALUES (?, ?)',
      [userId, city_name]
    );

    res.status(201).json({ message: 'Favorite added', id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error adding favorite' });
  }
};

// Delete Favorite
exports.deleteFavorite = async (req, res) => {
  const userId = req.user.id;
  const favoriteId = req.params.id;

  try {
    // Check if favorite belongs to user
    const [favorite] = await db.query(
      'SELECT * FROM favorites WHERE id = ? AND user_id = ?',
      [favoriteId, userId]
    );

    if (favorite.length === 0) {
      return res.status(404).json({ message: 'Favorite not found or unauthorized' });
    }

    // Delete
    await db.query('DELETE FROM favorites WHERE id = ?', [favoriteId]);

    res.json({ message: 'Favorite removed' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error deleting favorite' });
  }
};
