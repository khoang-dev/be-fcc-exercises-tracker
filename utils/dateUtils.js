const formatDate = (date) => {
  if (!date) return new Date().toISOString().split("T")[0];
  return new Date(date).toISOString().split("T")[0];
};

const formatDateString = (date) => {
  return new Date(date).toDateString();
};

const isValidDate = (dateString) => {
  return !isNaN(Date.parse(dateString));
};

module.exports = {
  formatDate,
  formatDateString,
  isValidDate,
}; 