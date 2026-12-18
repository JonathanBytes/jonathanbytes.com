"use client";

import { useMemo, useState } from "react";
import {
  categoriesAscending,
  categoriesDescending,
  old,
  recent,
  titleAscending,
  titleDescending,
} from "@/lib/sortPosts";
import BlogCard from "../BlogCard/BlogCard";
import { Search } from "../Search/Search";
import SelectMenu from "../SelectMenu/SelectMenu";

const SORTERS = {
  recent,
  old,
  titleAscending,
  titleDescending,
  categoriesAscending,
  categoriesDescending,
};

export default function PostList({ posts }) {
  const [sortBy, setSortBy] = useState("recent");
  const sortedPosts = useMemo(() => SORTERS[sortBy](posts), [sortBy, posts]);

  return (
    <>
      <div className="mb-4 flex w-full items-center justify-end gap-2">
        <Search />
        <SelectMenu value={sortBy} onChange={setSortBy} />
      </div>
      <ul className="pl-0">
        {sortedPosts.map((post, index) => (
          <BlogCard key={post.slug} post={post} preload={index === 0} />
        ))}
      </ul>
    </>
  );
}
