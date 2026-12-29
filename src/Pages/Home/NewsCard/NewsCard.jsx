import moment from "moment";
import React, { useState } from "react";
import { Badge, Button, Card, Image } from "react-bootstrap";
import {
  FaBookmark,
  FaCheck,
  FaEye,
  FaRegBookmark,
  FaShareAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import StarRating from "../../Shared/StarRating/StarRating";
import { useBookmarks } from "../../../Contexts/BookmarksProvider";

const NewsCard = ({ news }) => {
  const {
    _id,
    title,
    details = "",
    image_url,
    author,
    rating,
    total_view,
    others_info,
  } = news;

  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [copied, setCopied] = useState(false);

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
      // Ignore share cancellation / clipboard permission errors
    }
  };

  return (
    <Card className="news-card mb-4">
      <Card.Header className="d-flex gap-2 align-items-center bg-body-tertiary">
        <Image
          style={{ height: "40px", width: "40px", objectFit: "cover" }}
          src={author?.img}
          alt={authorName}
          roundedCircle
        />
        <div className="flex-grow-1">
          <p className="m-0 fw-medium">{authorName}</p>
          <p className="m-0 text-secondary">
            <small>
              {author?.published_date
                ? moment(author.published_date).format("YYYY-MM-DD")
                : "Unknown date"}
            </small>
          </p>
        </div>
        <div className="d-inline-flex align-items-center gap-1">
          {copied && (
            <Badge bg="success" className="me-1">
              <FaCheck className="me-1" />
              Copied
            </Badge>
          )}
          <Button
            variant="link"
            size="sm"
            className={`p-1 ${saved ? "text-danger" : "text-secondary"}`}
            onClick={() => toggleBookmark(news)}
            aria-label={saved ? "Remove bookmark" : "Save article"}
            title={saved ? "Remove bookmark" : "Save article"}
          >
            {saved ? <FaBookmark /> : <FaRegBookmark />}
          </Button>
          <Button
            variant="link"
            size="sm"
            className="p-1 text-secondary"
            onClick={handleShare}
            aria-label="Copy article link"
            title="Copy article link"
          >
            <FaShareAlt />
          </Button>
        </div>
      </Card.Header>
      <Card.Body>
        <div className="d-flex flex-wrap gap-2 mb-2">
          {others_info?.is_trending && <Badge bg="danger">Trending</Badge>}
          {others_info?.is_todays_pick && (
            <Badge bg="warning" text="dark">
              Today's Pick
            </Badge>
          )}
        </div>
        <Card.Title className="fw-bold">{title}</Card.Title>
        <Card.Img
          variant="top"
          src={image_url}
          alt={title}
          className="news-card-img my-2 rounded"
        />
        <Card.Text className="text-secondary mt-2">
          {details.length < 250 ? (
            <>{details}</>
          ) : (
            <>
              {details.substring(0, 250)}...{" "}
              <Link
                to={`/news/${_id}`}
                className="text-danger fw-semibold text-decoration-none"
              >
                Read More
              </Link>
            </>
          )}
        </Card.Text>
      </Card.Body>
      <Card.Footer className="text-muted d-flex align-items-center bg-body-tertiary">
        <div className="d-flex align-items-center gap-2 flex-grow-1">
          <StarRating value={rating?.number ?? 0} />
          <span className="mb-0 fw-medium">{rating?.number ?? 0}</span>
        </div>
        <div className="d-flex gap-2 align-items-center">
          <FaEye />
          <span className="mb-0">{total_view ?? 0}</span>
        </div>
      </Card.Footer>
    </Card>
  );
};

export default NewsCard;
