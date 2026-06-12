const timeCheck = (req, res, next) => {
  const now = new Date();

  const day = now.getDay();   // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHour) {
    next();
  } else {
    res.status(503).render("closed");
  }
};

module.exports = timeCheck;