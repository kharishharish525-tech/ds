const checkrole = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' })
  }

  if (req.user.role !== 'faculty') {
    return res.status(403).json({ error: 'Faculty access only' })
  }

  return next()
}

export default checkrole