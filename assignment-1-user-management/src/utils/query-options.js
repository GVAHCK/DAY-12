const buildUserFilter = (query) => {
  const filter = {};

  if (query.name) {
    filter.name = new RegExp(query.name, 'i');
  }

  if (query.email) {
    filter.email = query.email.toLowerCase();
  }

  if (query.age) {
    filter.age = Number(query.age);
  }

  if (query.city) {
    filter.city = new RegExp(query.city, 'i');
  }

  if (query.phone) {
    filter.phone = new RegExp(query.phone, 'i');
  }

  return filter;
};

const getPagination = (query) => {
  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(query.limit) || 10, 1), 100);
  const skip = (page - 1) * limit;

  return { page, limit, skip };
};

const getSort = (query, fallback = '-createdAt') => {
  return query.sort || fallback;
};

module.exports = {
  buildUserFilter,
  getPagination,
  getSort
};
