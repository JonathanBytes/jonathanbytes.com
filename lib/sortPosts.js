// Post dates are written as DD/MM/YYYY in the frontmatter.
const toTime = (date = "") => {
  const [day, month, year] = date.split("/").map(Number);
  return Date.UTC(year, month - 1, day);
};

const compareByCategoriesAndTitle = (a, b) => {
  const categoriesA = (a.categories || []).join(",").toLowerCase();
  const categoriesB = (b.categories || []).join(",").toLowerCase();

  return categoriesA.localeCompare(categoriesB);
};

const compareByTitle = (a, b) => {
  return a.title.localeCompare(b.title);
};

export const recent = (posts) => {
  const sortedPosts = posts.slice().sort((a, b) => {
    return toTime(b.date) - toTime(a.date);
  });
  return sortedPosts;
};

export const old = (posts) => {
  const sortedPosts = posts.slice().sort((a, b) => {
    return toTime(a.date) - toTime(b.date);
  });
  return sortedPosts;
};

export const titleAscending = (posts) => {
  const sortedPosts = posts.slice().sort((a, b) => {
    return a.title.localeCompare(b.title);
  });
  return sortedPosts;
};

export const titleDescending = (posts) => {
  const sortedPosts = posts.slice().sort((a, b) => {
    return b.title.localeCompare(a.title);
  });
  return sortedPosts;
};

export const categoriesAscending = (posts) => {
  const postsWithCategories = posts.filter((post) => post.categories);
  const postsWithoutCategories = posts.filter((post) => !post.categories);

  const sortedPostsWithCategories = postsWithCategories
    .slice()
    .sort(compareByCategoriesAndTitle);
  const sortedPostsWithoutCategories = postsWithoutCategories
    .slice()
    .sort(compareByTitle);

  return sortedPostsWithCategories.concat(sortedPostsWithoutCategories);
};

export const categoriesDescending = (posts) => {
  const sortedPosts = posts.slice().sort((a, b) => {
    const categoriesA = (a.categories || []).join(",").toLowerCase();
    const categoriesB = (b.categories || []).join(",").toLowerCase();
    return categoriesB.localeCompare(categoriesA);
  });
  return sortedPosts;
};

export const filteredPostsByCategory = (category, posts) => {
  return posts.filter((post) => post.categories?.includes(category));
};
