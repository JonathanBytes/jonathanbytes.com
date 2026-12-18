import Image from "next/image";
import Link from "next/link";
import { PillCategories } from "../Pill/Pill";
import ReadTime from "../ReadTime";
import styles from "./blogCard.module.css";

function BlogCard({ post, preload = false }) {
  const {
    slug,
    title,
    description,
    image,
    date,
    categories = [],
    readTime,
  } = post;
  const href = `/post/${slug}`;
  return (
    <li className={styles.blogCard}>
      <div className="relative">
        <div className="absolute bottom-2 z-10 flex justify-end">
          <PillCategories categories={categories} />
        </div>
        <Link href={href} className={styles.cardImgA}>
          <Image
            className={styles.cardImg}
            src={image.src}
            alt={image.alt}
            width="500"
            height="250"
            preload={preload}
          />
        </Link>
      </div>
      <Link href={href}>
        <div className={styles.blogCardContent}>
          <h2 className={styles.blogCardTitle}>{title}</h2>
          <p className={styles.blogCardDate}>{date}</p>
          <ReadTime readTime={readTime} />
          <p className={styles.blogCardP}>{description}</p>
        </div>
      </Link>
    </li>
  );
}

export default BlogCard;
