import moment from "moment";
import React, { useState } from "react";
import { Badge, Button, Card, Image } from "react-bootstrap";
import {
  FaArrowLeft,
  FaBookmark,
  FaCheck,
  FaEye,
  FaRegBookmark,
  FaShareAlt,
} from "react-icons/fa";
import { Link, useLoaderData } from "react-router-dom";
import EditorsInsight from "./EditorsInsight/EditorsInsight";
import StarRating from "../Shared/StarRating/StarRating";
import { useBookmarks } from "../../Contexts/BookmarksProvider";

const News = () => {
  const news = useLoaderData();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [copied, setCopied] = useState(false);

  if (!news || !news._id) {
    return (
      <Card className="p-4 text-center">
        <Card.Body>
          <Card.Title>News article not found</Card.Title>
          <Card.Text>
            The article you requested could not be found or is unavailable.
          </Card.Text>
          <Button as={Link} to="/category/0" variant="danger">
            <FaArrowLeft className="me-2" />
            Back to all news
          </Button>
        </Card.Body>
      </Card>
    );
  }

  const {
    _id,
    title,
    details,
    image_url,
    category_id,
    author,
    rating,
    total_view,
    others_info,
  } = news;

  const saved = isBookmarked(_id);
  const authorName = author?.name?.trim() || "Editorial Desk";

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/news/${_id}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else if (navigator.share) {
        await navigator.share({ title, url: shareUrl });
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore cancellation / permission errors
    }
  };

  return (
    <div>
      <Card>
        <Card.Img variant="top" src={image_url} alt={title} />
        <Card.Body>
          <div className="d-flex flex-wrap gap-2 mb-2">
            {others_info?.is_trending && <Badge bg="danger">Trending</Badge>}
            {others_info?.is_todays_pick && (
              <Badge bg="warning" text="dark">
                Today's Pick
              </Badge>
            )}
          </div>
          <Card.Title as="h2" className="mb-3">
            {title}
          </Card.Title>

          <div className="d-flex flex-wrap align-items-center gap-3 pb-3 mb-3 border-bottom">
            <div className="d-flex align-items-center gap-2">
              <Image
                src={author?.img}
                alt={authorName}
                roundedCircle
                width={40}
                height={40}
                style={{ objectFit: "cover" }}
              />
              <div>
                <div className="fw-medium small">{authorName}</div>
                <div className="text-secondary small">
                  {author?.published_date
                    ? moment(author.published_date).format("YYYY-MM-DD")
                    : "Unknown date"}
                </div>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2 ms-md-auto">
              <StarRating value={rating?.number ?? 0} />
              <span className="small fw-medium">{rating?.number ?? 0}</span>
              <span className="text-secondary mx-1">•</span>
              <FaEye className="text-secondary" />
              <span className="small">{total_view ?? 0}</span>
            </div>

            <div className="d-flex align-items-center gap-2">
              <Button
                variant={saved ? "danger" : "outline-secondary"}
                size="sm"
                onClick={() => toggleBookmark(news)}
              >
                {saved ? (
                  <>
                    <FaBookmark className="me-1" /> Saved
                  </>
                ) : (
                  <>
                    <FaRegBookmark className="me-1" /> Save
                  </>
                )}
              </Button>
              <Button
                variant={copied ? "success" : "outline-secondary"}
                size="sm"
                onClick={handleShare}
              >
                {copied ? (
                  <>
                    <FaCheck className="me-1" /> Copied
                  </>
                ) : (
                  <>
                    <FaShareAlt className="me-1" /> Share
                  </>
                )}
              </Button>
            </div>
          </div>

          <Card.Text style={{ lineHeight: 1.75 }}>{details}</Card.Text>
          <Button as={Link} to={`/category/${category_id}`} variant="danger">
            <FaArrowLeft className="me-2" />
            All news in this category
          </Button>
        </Card.Body>
      </Card>

      <EditorsInsight></EditorsInsight>
    </div>
  );
};

export default News;
