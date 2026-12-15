import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../../models/user.js';
import Company from '../../models/company.js';
import authorization from '../../middleware/authorization.js';

const router = express.Router();

/**
 * Shared refresh-token handler used by /api/refresh-token and /api/auth/refresh-token.
 */
export const handleRefreshToken = async (req, res) => {
  try {
    const refreshToken = req.body?.refreshToken || req.cookies?.refreshToken;
    if (!refreshToken) {
      return res.status(400).json({ error: 'Refresh token required' });
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(403).json({ error: 'Invalid user' });
    }

    const newAccessToken = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({ accessToken: newAccessToken });
  } catch (err) {
    res.status(403).json({ error: 'Invalid refresh token' });
  }
};

/**
 * Logout handler clearing authentication cookies.
 */
export const handleLogout = (req, res) => {
  res.clearCookie('accessToken');
  res.clearCookie('refreshToken');
  res.status(200).json({ success: true, message: 'Logged out successfully' });
};

router.post('/auth/logout', handleLogout);
router.post('/refresh-token', handleRefreshToken);

router.get('/company', authorization, async (req, res) => {
  try {
    const company = await Company.findOne({ userId: req.user.userId });
    if (!company) {
      return res.status(404).json({ error: 'Entreprise non trouvée pour cet utilisateur' });
    }
    res.status(200).json({ success: true, company, data: company });
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'entreprise:', error);
    res.status(500).json({ error: 'Erreur interne du serveur' });
  }
});

export default router;
