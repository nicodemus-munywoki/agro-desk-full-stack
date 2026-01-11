export const permit = (allowedRoles) => (req, res, next) => {
  const allowed = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
  const userRoles = req.user?.roles || [];

  const hasRole = userRoles.some((r) => allowed.includes(r));
  if (!hasRole)
    return res.status(403).json({ message: 'Forbidden: insufficient role' });

  next();
};
